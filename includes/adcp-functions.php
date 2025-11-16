<?php
/**
 * AdsCampaignPro Global Helper Functions
 */

if ( ! defined( 'WPINC' ) ) {
	die;
}

/**
 * Get a specific setting from the AdsCampaignPro options.
 *
 * @param string $key The key of the setting.
 * @param mixed $default The default value if not found.
 * @return mixed The setting value.
 */
function adcp_get_setting( $key, $default = '' ) {
    $options = get_option( 'adcp_settings' );
    return isset( $options[$key] ) && $options[$key] !== '' ? $options[$key] : $default;
}

/**
 * Defines the specific wp_kses allowlist for ad embed codes.
 *
 * @return array
 */
function adcp_get_kses_allowlist() {
    // Get the default allowed HTML
    $allowed_html = wp_kses_allowed_html( 'post' );

    // Add iframe
    $allowed_html['iframe'] = [
        'src'             => true,
        'width'           => true,
        'height'          => true,
        'frameborder'     => true,
        'allow'           => true,
        'allowfullscreen' => true,
        'loading'         => true,
        'referrerpolicy'  => true,
        'style'           => true,
    ];

    // Add script
    $allowed_html['script'] = [
        'src'         => true,
        'type'        => true,
        'async'       => true,
        'defer'       => true,
        'crossorigin' => true,
    ];
    
    // Add ins (for AdSense)
    $allowed_html['ins'] = [
        'class'                 => true,
        'style'                 => true,
        'data-ad-client'        => true,
        'data-ad-slot'          => true,
        'data-ad-format'        => true,
        'data-ad-layout-key'    => true,
        'data-full-width-responsive' => true,
    ];

    // Add div
    $allowed_html['div'] = [
        'class' => true,
        'style' => true,
    ];
    
    // Ensure all data-* attributes are allowed on ins and div
    $allowed_html['ins']['data-*'] = true;
    $allowed_html['div']['data-*'] = true;

    return $allowed_html;
}