<?php
/**
 * BrandLift Global - the whole public site rendered by the HeroUI (React) build.
 *
 * Source: brandlift-global/heroui, apps/brandlift-home2. `pnpm build` writes dist/, which is
 * uploaded to wp-content/uploads/bl-site/ (assets, img, pages/<key>.html, site.json).
 *
 * Each front-end request is mapped to a prerendered page key (front page, pages by slug, posts,
 * blog and archives, 404). WordPress head/footer still run (Rank Math SEO, Site Kit, Meta pixel,
 * admin bar), but theme/Elementor styles and the other sandbox injections are stripped so they
 * cannot restyle the HeroUI components. Blog regions are filled into <!--BL:name--> markers here.
 *
 * Rollback: set the option bl_site_enabled to '0' (or delete this file). Admins can preview the
 * previous Elementor design on any URL with ?bl_classic=1.
 *
 * Maintenance mode: option bl_site_maintenance = '1'. Logged-out visitors get the maintenance page
 * (WP page /maintenance/) at the home URL with a 503 + Retry-After, and every other front-end URL
 * redirects there. Logged-in editors and admins keep seeing the full site.
 */
if (!defined('ABSPATH')) exit;

const BL_SITE_DIR = 'bl-site';

/* ------------------------------------------------------------------ build files */

function bl_site_path($file = '') {
    $up = wp_upload_dir();
    return trailingslashit($up['basedir']) . BL_SITE_DIR . '/' . ltrim($file, '/');
}

function bl_site_manifest() {
    static $site = null;
    if ($site === null) {
        $raw = @file_get_contents(bl_site_path('site.json'));
        $site = $raw ? json_decode($raw, true) : false;
    }
    return $site;
}

function bl_site_enabled() {
    if (get_option('bl_site_enabled', '1') !== '1') return false;
    if (isset($_GET['bl_classic']) && current_user_can('manage_options')) return false;
    return (bool) bl_site_manifest();
}

/* ------------------------------------------------------------------ routing */

/** Retired URLs that should land on their new homes (older service slugs live in Rank Math redirections). */
function bl_site_redirects() {
    return [
        'homepage-2' => '/',
        'industries' => '/#industries',
    ];
}

function bl_site_request_slug() {
    $path = trim((string) parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH), '/');
    return strtolower($path);
}

/** Map the current query to a page key from site.json, or null to let WordPress render. */
function bl_site_resolve_key() {
    $site = bl_site_manifest();
    if (!$site) return null;
    if (is_front_page()) return 'home';
    if (is_singular('post')) return 'post';
    if (is_page()) {
        $slug = get_post_field('post_name', get_queried_object_id());
        if ($slug === 'blog') return 'blog';
        foreach ($site['pages'] as $key => $page) {
            if (($page['wp'] ?? '') === 'page:' . $slug) return $key;
        }
        return null;
    }
    if (is_home() || is_archive() || is_search()) return 'blog';
    if (is_404()) return 'notfound';
    return null;
}

/* ------------------------------------------------------------------ blog markup */

function bl_site_reading_time($post) {
    $words = str_word_count(wp_strip_all_tags((string) get_post_field('post_content', $post)));
    return max(1, (int) round($words / 220)) . ' min read';
}

/** Category photo used when a post has no featured image. */
function bl_site_fallback_image($post) {
    $map = [
        'branding' => 'svc-branding',
        'local-seo' => 'pg-audit',
        'paid-ads' => 'svc-social',
        'social-media' => 'svc-social',
        'web-development' => 'svc-web',
        'automations' => 'pg-automations',
    ];
    $slot = 'pg-web';
    foreach (get_the_category($post->ID) as $cat) {
        if (isset($map[$cat->slug])) { $slot = $map[$cat->slug]; break; }
    }
    return content_url('uploads/' . BL_SITE_DIR . '/img/' . $slot . '.webp');
}

function bl_site_card($post, $heading = 'h2') {
    $cats = get_the_category($post->ID);
    $cat = $cats ? $cats[0]->name : 'Article';
    $img = has_post_thumbnail($post)
        ? get_the_post_thumbnail($post, 'medium_large', ['alt' => '', 'loading' => 'lazy'])
        : '<img src="' . esc_url(bl_site_fallback_image($post)) . '" alt="" loading="lazy">';
    $excerpt = wp_trim_words(get_the_excerpt($post), 24, '…');

    return '<a class="bl-post-card" href="' . esc_url(get_permalink($post)) . '">'
        . '<div class="bl-post-card__media">' . $img . '</div>'
        . '<div class="bl-post-card__body"><div class="bl-post-card__meta">'
        . '<span class="bl-post-card__cat">' . esc_html($cat) . '</span>'
        . '<span>' . esc_html(get_the_date('M j, Y', $post)) . '</span>'
        . '<span class="bl-post-meta__dot">•</span><span>' . esc_html(bl_site_reading_time($post)) . '</span></div>'
        . '<' . $heading . ' class="bl-post-card__title">' . esc_html(get_the_title($post)) . '</' . $heading . '>'
        . '<p class="bl-post-card__excerpt">' . esc_html($excerpt) . '</p>'
        . '<span class="bl-post-card__more">Read article →</span></div></a>';
}

function bl_site_cat_chips($active_id = 0, $only = null) {
    $cats = $only ?? get_categories(['hide_empty' => true]);
    $out = $only === null
        ? '<a class="bl-chip-link" href="' . esc_url(home_url('/blog/')) . '"' . ($active_id ? '' : ' aria-current="page"') . '>All</a>'
        : '';
    foreach ($cats as $cat) {
        $current = $cat->term_id === $active_id ? ' aria-current="page"' : '';
        $out .= '<a class="bl-chip-link" href="' . esc_url(get_category_link($cat)) . '"' . $current . '>' . esc_html($cat->name) . '</a>';
    }
    return $out;
}

function bl_site_blog_slots() {
    global $wp_query;
    $paged = max(1, (int) get_query_var('paged'));
    $query = is_page() ? new WP_Query([
        'ignore_sticky_posts' => true,
        'paged' => $paged,
        'post_status' => 'publish',
        'post_type' => 'post',
        'posts_per_page' => 9,
    ]) : $wp_query;

    $title = 'Ideas that help small businesses grow';
    $lead = 'Practical playbooks on branding, websites, local SEO, AI visibility and automation.';
    $active = 0;
    if (is_category()) {
        $term = get_queried_object();
        $active = $term->term_id;
        $title = $term->name;
        $lead = term_description($term) ? wp_strip_all_tags(term_description($term)) : 'Articles filed under ' . $term->name . '.';
    } elseif (is_search()) {
        $title = 'Search results for “' . get_search_query() . '”';
        $lead = sprintf(_n('%d article found.', '%d articles found.', (int) $query->found_posts), (int) $query->found_posts);
    } elseif (is_archive()) {
        $title = wp_strip_all_tags(get_the_archive_title());
        $lead = 'Browse every article in this archive.';
    }

    $cards = '';
    foreach ($query->posts as $post) $cards .= bl_site_card($post);
    if ($cards === '') {
        $cards = '<div class="bl-empty" style="grid-column:1/-1">No articles here yet. '
            . '<a href="' . esc_url(home_url('/blog/')) . '">See all articles</a>.</div>';
    }

    $pagination = (string) paginate_links([
        'current' => $paged,
        'mid_size' => 1,
        'next_text' => 'Older →',
        'prev_text' => '← Newer',
        'total' => (int) $query->max_num_pages,
    ]);

    return [
        'blog-cats' => bl_site_cat_chips($active),
        'blog-lead' => esc_html($lead),
        'blog-pagination' => $pagination,
        'blog-posts' => $cards,
        'blog-title' => esc_html($title),
    ];
}

function bl_site_post_slots() {
    $post = get_queried_object();
    setup_postdata($GLOBALS['post'] = $post);

    $image = has_post_thumbnail($post)
        ? get_the_post_thumbnail($post, 'full', ['alt' => '', 'class' => 'bl-post-hero-img', 'fetchpriority' => 'high'])
        : '<img class="bl-post-hero-img" src="' . esc_url(bl_site_fallback_image($post)) . '" alt="" fetchpriority="high">';

    $related_posts = get_posts([
        'exclude' => [$post->ID],
        'numberposts' => 3,
        'post_status' => 'publish',
    ]);
    $related = '';
    foreach ($related_posts as $r) $related .= bl_site_card($r, 'h3');
    if ($related === '') $related = '<div class="bl-empty" style="grid-column:1/-1">More articles are on the way.</div>';

    $dot = '<span class="bl-post-meta__dot">•</span>';
    $slots = [
        'post-cats' => bl_site_cat_chips(0, get_the_category($post->ID)),
        'post-content' => apply_filters('the_content', $post->post_content),
        'post-image' => $image,
        'post-meta' => '<span>BrandLift Global Team</span>' . $dot
            . '<time datetime="' . esc_attr(get_the_date('c', $post)) . '">' . esc_html(get_the_date('M j, Y', $post)) . '</time>'
            . $dot . '<span>' . esc_html(bl_site_reading_time($post)) . '</span>',
        'post-related' => $related,
        'post-title' => esc_html(get_the_title($post)),
    ];
    wp_reset_postdata();
    return $slots;
}

/* ------------------------------------------------------------------ isolation */

function bl_site_callback_file($fn) {
    try {
        if (is_array($fn)) return (new ReflectionMethod($fn[0], $fn[1]))->getFileName();
        if (is_string($fn) && str_contains($fn, '::')) return (new ReflectionMethod($fn))->getFileName();
        return (new ReflectionFunction($fn))->getFileName();
    } catch (Throwable $e) {
        return '';
    }
}

/** Drop hooks registered by the other sandbox files (CSS/JS written for the Elementor pages). */
function bl_site_strip_sandbox_hooks() {
    global $wp_filter;
    $sandbox = wp_normalize_path(WP_CONTENT_DIR . '/novamira-sandbox/');
    $self = wp_normalize_path(__FILE__);
    foreach (['wp_head', 'wp_body_open', 'wp_footer', 'wp_enqueue_scripts', 'wp_print_styles', 'body_class'] as $hook) {
        if (empty($wp_filter[$hook])) continue;
        foreach ($wp_filter[$hook]->callbacks as $priority => $callbacks) {
            foreach ($callbacks as $cb) {
                $file = wp_normalize_path((string) bl_site_callback_file($cb['function']));
                if ($file && str_starts_with($file, $sandbox) && $file !== $self) {
                    remove_filter($hook, $cb['function'], $priority);
                }
            }
        }
    }
    remove_action('wp_head', 'wp_custom_css_cb', 101);
    remove_action('wp_head', 'print_emoji_detection_script', 7);
    remove_action('wp_print_styles', 'print_emoji_styles');
}

function bl_site_dequeue_styles() {
    $keep = ['admin-bar', 'dashicons'];
    foreach (wp_styles()->queue as $handle) {
        if (!in_array($handle, $keep, true)) wp_dequeue_style($handle);
    }
}

function bl_site_drop_script($tag, $handle) {
    foreach (['elementor', 'e-', 'swiper', 'jquery', 'imagesloaded', 'wp-block', 'smartmenus', 'pro-'] as $prefix) {
        if (str_starts_with($handle, $prefix)) return '';
    }
    return $tag;
}

/* ------------------------------------------------------------------ render */

/* ------------------------------------------------------------------ maintenance */

function bl_site_maintenance_on() {
    return get_option('bl_site_maintenance', '0') === '1' && !current_user_can('edit_pages');
}

/**
 * Runs on `wp` (before Rank Math redirections and template_redirect): visitors on any URL but the
 * home page are sent home; the home page is rendered as the maintenance page further down.
 */
add_action('wp', function () {
    if (is_admin() || wp_doing_ajax() || wp_doing_cron() || is_robots() || is_favicon() || !bl_site_maintenance_on()) return;
    if (defined('REST_REQUEST') && REST_REQUEST) return;
    if (is_front_page() && !is_paged() && bl_site_request_slug() === '') return;
    do_action('litespeed_control_set_nocache', 'bl maintenance');
    nocache_headers();
    wp_redirect(home_url('/'), 302, 'BrandLift');
    exit;
}, -1000);

/* ------------------------------------------------------------------ render */

function bl_site_render($key, $status = 200) {
    $site = bl_site_manifest();
    $html = $site ? @file_get_contents(bl_site_path('pages/' . $key . '.html')) : false;
    if (!$html || empty($site['pages'][$key])) return false; // Missing build: let the caller fall back.

    $slots = $key === 'blog' ? bl_site_blog_slots() : ($key === 'post' ? bl_site_post_slots() : []);
    $html = preg_replace_callback('/<!--BL:([a-z0-9-]+)-->/', fn($m) => $slots[$m[1]] ?? '', $html);

    bl_site_strip_sandbox_hooks();
    add_action('wp_enqueue_scripts', 'bl_site_dequeue_styles', PHP_INT_MAX);
    add_action('wp_print_styles', 'bl_site_dequeue_styles', 0);
    add_action('wp_print_footer_scripts', 'bl_site_dequeue_styles', 0);
    // Elementor enqueues its frontend from wp_footer, too late to dequeue: drop the tags at print time.
    add_filter('script_loader_tag', 'bl_site_drop_script', 10, 2);
    remove_action('wp_head', '_wp_render_title_tag', 1);
    add_filter('body_class', fn($classes) => array_merge($classes, ['bl-heroui-site', 'bl-page-' . $key]));

    if ($status !== 200) {
        status_header($status);
        if ($status === 503) header('Retry-After: 3600');
    }

    $head = implode("\n", array_merge($site['head'] ?? [], $site['pages'][$key]['head'] ?? []));
    ?><!doctype html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo('charset'); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#6440E8">
<title><?php echo esc_html(wp_get_document_title()); ?></title>
<?php echo $head; // From our own build manifest. ?>
<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<?php echo $html; // Prerendered by our own build; slot content escaped above. ?>
<?php wp_footer(); ?>
</body>
</html><?php
    return true;
}

add_action('template_redirect', function () {
    if (is_admin() || wp_doing_ajax() || is_feed() || is_embed() || is_preview()) return;
    if (is_robots() || is_favicon()) return;

    if (bl_site_maintenance_on()) {
        do_action('litespeed_control_set_nocache', 'bl maintenance');
        nocache_headers();
        if (!bl_site_render('maintenance', 503)) {
            wp_die('We are upgrading our site and will be back shortly.', 'Scheduled maintenance', ['response' => 503]);
        }
        exit;
    }

    $slug = bl_site_request_slug();
    $redirects = bl_site_redirects();
    if (isset($redirects[$slug]) && get_option('bl_site_enabled', '1') === '1') {
        wp_safe_redirect(home_url($redirects[$slug]), 301, 'BrandLift');
        exit;
    }

    if (!bl_site_enabled()) return;
    $key = bl_site_resolve_key();
    if ($key !== null && bl_site_render($key)) exit;
}, 1);

/* ------------------------------------------------------------------ leads */

add_action('init', function () {
    register_post_type('bl_lead', [
        'capability_type' => 'post',
        'capabilities' => ['create_posts' => 'do_not_allow'],
        'exclude_from_search' => true,
        'labels' => ['name' => 'Leads', 'singular_name' => 'Lead', 'menu_name' => 'Leads'],
        'map_meta_cap' => true,
        'menu_icon' => 'dashicons-email-alt',
        'public' => false,
        'publicly_queryable' => false,
        'show_in_rest' => false,
        'show_ui' => true,
        'supports' => ['title', 'editor'],
    ]);
});

add_filter('manage_bl_lead_posts_columns', fn($cols) => [
    'cb' => $cols['cb'],
    'title' => 'Lead',
    'bl_kind' => 'Form',
    'bl_email' => 'Email',
    'date' => 'Received',
]);

add_action('manage_bl_lead_posts_custom_column', function ($col, $id) {
    if ($col === 'bl_kind') echo esc_html(get_post_meta($id, '_bl_kind', true) === 'audit' ? 'Free audit' : 'Contact');
    if ($col === 'bl_email') {
        $email = get_post_meta($id, '_bl_email', true);
        echo '<a href="mailto:' . esc_attr($email) . '">' . esc_html($email) . '</a>';
    }
}, 10, 2);

function bl_site_lead_error($message, $status = 400) {
    return new WP_REST_Response(['message' => $message, 'ok' => false], $status);
}

function bl_site_handle_lead(WP_REST_Request $req) {
    $p = $req->get_json_params();
    if (!is_array($p)) return bl_site_lead_error('Please fill in the form and try again.');

    $field = fn($k, $max) => mb_substr(trim(sanitize_textarea_field((string) ($p[$k] ?? ''))), 0, $max);
    $kind = ($p['kind'] ?? '') === 'audit' ? 'audit' : 'contact';
    $name = $field('name', 120);
    $email = sanitize_email((string) ($p['email'] ?? ''));
    $company = $field('company', 160);
    $website = esc_url_raw($field('website', 300));
    $budget = $field('budget', 40);
    $message = $field('message', 5000);

    // Bots: a filled honeypot or an instant submit gets a quiet "ok" and is not stored.
    if (!empty($p['company_url']) || (int) ($p['elapsed'] ?? 0) < 2500) {
        return new WP_REST_Response(['ok' => true], 200);
    }

    $ip = sanitize_text_field($_SERVER['REMOTE_ADDR'] ?? '');
    $rate_key = 'bl_lead_rate_' . md5($ip);
    $count = (int) get_transient($rate_key);
    if ($count >= 5) return bl_site_lead_error('Too many messages from your network. Please email us instead.', 429);

    if ($name === '') return bl_site_lead_error('Please add your name.');
    if (!is_email($email)) return bl_site_lead_error('Please enter a valid email address.');
    if ($kind === 'audit' && $website === '') return bl_site_lead_error('Please add your website so we can audit it.');
    if ($kind === 'contact' && $message === '') return bl_site_lead_error('Please add a short message.');
    $budgets = ['Under $1k', '$1k to $3k', '$3k to $6k', '$6k+', 'Let us discuss'];
    if ($budget !== '' && !in_array($budget, $budgets, true)) $budget = '';

    set_transient($rate_key, $count + 1, HOUR_IN_SECONDS);

    $label = $kind === 'audit' ? 'Free audit request' : 'New enquiry';
    $lines = array_filter([
        'Form' => $kind === 'audit' ? 'Free audit' : 'Contact',
        'Name' => $name,
        'Email' => $email,
        'Company' => $company,
        'Website' => $website,
        'Monthly budget' => $budget,
        'Page' => esc_url_raw((string) $req->get_header('referer')),
    ]);
    $body = '';
    foreach ($lines as $k => $v) $body .= $k . ': ' . $v . "\n";
    $body .= "\n" . ($message !== '' ? $message : '(no message)') . "\n";

    $lead_id = wp_insert_post([
        'post_content' => $body,
        'post_status' => 'private',
        'post_title' => $label . ': ' . $name,
        'post_type' => 'bl_lead',
    ]);
    if ($lead_id && !is_wp_error($lead_id)) {
        update_post_meta($lead_id, '_bl_kind', $kind);
        update_post_meta($lead_id, '_bl_email', $email);
    }

    $to = get_option('bl_site_lead_to') ?: get_option('admin_email');
    $headers = ['Reply-To: ' . $name . ' <' . $email . '>'];
    $from = get_option('bl_site_lead_from');
    if ($from) $headers[] = 'From: BrandLift Global <' . $from . '>';
    $sent = wp_mail($to, $label . ' - BrandLift Global', $body, $headers);
    if ($lead_id && !is_wp_error($lead_id)) update_post_meta($lead_id, '_bl_mailed', $sent ? '1' : '0');

    if (!$lead_id && !$sent) return bl_site_lead_error('We could not send your message. Please email us instead.', 500);
    return new WP_REST_Response(['ok' => true], 200);
}

add_action('rest_api_init', function () {
    register_rest_route('bl/v1', '/lead', [
        'callback' => 'bl_site_handle_lead',
        'methods' => 'POST',
        'permission_callback' => '__return_true',
    ]);
});
