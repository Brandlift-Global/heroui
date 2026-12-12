<?php
/**
 * BrandLift Global - "Homepage 2", the homepage rebuilt with HeroUI (React).
 * Source: brandlift-global/heroui, apps/brandlift-home2. Build output lives in
 * wp-content/uploads/bl-heroui-home2/ (home2.js, home2.css, prerendered home2.html).
 * Pages flagged with the _bl_heroui_home2 meta render as a standalone document: WordPress
 * head/footer still run (SEO, analytics, pixel, admin bar), but theme styles and the other
 * sandbox injections are stripped so they cannot restyle the HeroUI components.
 */
if (!defined('ABSPATH')) exit;

const BL_HOME2_META = '_bl_heroui_home2';
const BL_HOME2_DIR = 'bl-heroui-home2';

function bl_home2_is_active() {
    return is_page() && get_post_meta(get_queried_object_id(), BL_HOME2_META, true) === '1';
}

function bl_home2_asset($file) {
    $up = wp_upload_dir();
    $path = trailingslashit($up['basedir']) . BL_HOME2_DIR . '/' . $file;
    $url = trailingslashit(set_url_scheme($up['baseurl'], 'https')) . BL_HOME2_DIR . '/' . $file;
    return [$path, file_exists($path) ? add_query_arg('ver', filemtime($path), $url) : $url];
}

function bl_home2_callback_file($fn) {
    try {
        if (is_array($fn)) return (new ReflectionMethod($fn[0], $fn[1]))->getFileName();
        if (is_string($fn) && str_contains($fn, '::')) return (new ReflectionMethod($fn))->getFileName();
        return (new ReflectionFunction($fn))->getFileName();
    } catch (Throwable $e) {
        return '';
    }
}

/** Drop hooks registered by other sandbox files (site-wide CSS/JS for the Elementor pages). */
function bl_home2_strip_sandbox_hooks() {
    global $wp_filter;
    $sandbox = wp_normalize_path(WP_CONTENT_DIR . '/novamira-sandbox/');
    $self = wp_normalize_path(__FILE__);
    foreach (['wp_head', 'wp_body_open', 'wp_footer', 'wp_enqueue_scripts', 'wp_print_styles', 'body_class'] as $hook) {
        if (empty($wp_filter[$hook])) continue;
        foreach ($wp_filter[$hook]->callbacks as $priority => $callbacks) {
            foreach ($callbacks as $cb) {
                $file = wp_normalize_path((string) bl_home2_callback_file($cb['function']));
                if ($file && str_starts_with($file, $sandbox) && $file !== $self) {
                    remove_filter($hook, $cb['function'], $priority);
                }
            }
        }
    }
    remove_action('wp_head', 'wp_custom_css_cb', 101);
}

function bl_home2_dequeue_styles() {
    $keep = ['admin-bar', 'dashicons'];
    foreach (wp_styles()->queue as $handle) {
        if (!in_array($handle, $keep, true)) wp_dequeue_style($handle);
    }
}

add_action('template_redirect', function () {
    if (!bl_home2_is_active()) return;

    [$html_path] = bl_home2_asset('home2.html');
    [, $css_url] = bl_home2_asset('home2.css');
    [, $js_url] = bl_home2_asset('home2.js');
    if (!file_exists($html_path)) return; // Build missing: fall back to the normal page template.

    bl_home2_strip_sandbox_hooks();
    add_action('wp_enqueue_scripts', 'bl_home2_dequeue_styles', PHP_INT_MAX);
    add_action('wp_print_styles', 'bl_home2_dequeue_styles', 0);
    add_action('wp_print_footer_scripts', 'bl_home2_dequeue_styles', 0);
    // Elementor enqueues its frontend from wp_footer, too late to dequeue; drop the tags at print time.
    add_filter('script_loader_tag', fn($tag, $handle) => str_starts_with($handle, 'elementor') ? '' : $tag, 10, 2);
    remove_action('wp_head', '_wp_render_title_tag', 1);

    ?><!doctype html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo('charset'); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title><?php echo esc_html(wp_get_document_title()); ?></title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&amp;display=swap">
<link rel="stylesheet" id="bl-home2-css" href="<?php echo esc_url($css_url); ?>">
<link rel="preload" as="image" href="https://brandliftglobal.com/wp-content/uploads/bl-clone/hero-team.jpg" fetchpriority="high">
<?php wp_head(); ?>
</head>
<body <?php body_class('bl-heroui-home2'); ?>>
<?php wp_body_open(); ?>
<div id="bl-home2" class="no-js"><?php echo file_get_contents($html_path); // Prerendered by our own build. ?></div>
<script type="module" src="<?php echo esc_url($js_url); ?>"></script>
<?php wp_footer(); ?>
</body>
</html><?php
    exit;
}, 1);
