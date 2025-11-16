<?php
/**
 * Registers the Custom Post Type for Campaigns.
 */
class Adcp_Cpt {

    public function register_cpt() {
        $labels = array(
            'name'                  => _x( 'Ad Campaigns', 'Post Type General Name', 'adscampaignpro' ),
            'singular_name'         => _x( 'Ad Campaign', 'Post Type Singular Name', 'adscampaignpro' ),
            'menu_name'             => __( 'Ad Campaigns', 'adscampaignpro' ),
            'name_admin_bar'        => __( 'Ad Campaign', 'adscampaignpro' ),
            'archives'              => __( 'Campaign Archives', 'adscampaignpro' ),
            'attributes'            => __( 'Campaign Attributes', 'adscampaignpro' ),
            'parent_item_colon'     => __( 'Parent Campaign:', 'adscampaignpro' ),
            'all_items'             => __( 'All Campaigns', 'adscampaignpro' ),
            'add_new_item'          => __( 'Add New Campaign', 'adscampaignpro' ),
            'add_new'               => __( 'Add New', 'adscampaignpro' ),
            'new_item'              => __( 'New Campaign', 'adscampaignpro' ),
            'edit_item'             => __( 'Edit Campaign', 'adscampaignpro' ),
            'update_item'           => __( 'Update Campaign', 'adscampaignpro' ),
            'view_item'             => __( 'View Campaign', 'adscampaignpro' ),
            'view_items'            => __( 'View Campaigns', 'adscampaignpro' ),
            'search_items'          => __( 'Search Campaign', 'adscampaignpro' ),
            'not_found'             => __( 'Not found', 'adscampaignpro' ),
            'not_found_in_trash'    => __( 'Not found in Trash', 'adscampaignpro' ),
            'featured_image'        => __( 'Featured Image', 'adscampaignpro' ),
            'set_featured_image'    => __( 'Set featured image', 'adscampaignpro' ),
            'remove_featured_image' => __( 'Remove featured image', 'adscampaignpro' ),
            'use_featured_image'    => __( 'Use as featured image', 'adscampaignpro' ),
            'insert_into_item'      => __( 'Insert into campaign', 'adscampaignpro' ),
            'uploaded_to_this_item' => __( 'Uploaded to this campaign', 'adscampaignpro' ),
            'items_list'            => __( 'Campaigns list', 'adscampaignpro' ),
            'items_list_navigation' => __( 'Campaigns list navigation', 'adscampaignpro' ),
            'filter_items_list'     => __( 'Filter campaigns list', 'adscampaignpro' ),
        );
        $args = array(
            'label'                 => __( 'Ad Campaign', 'adscampaignpro' ),
            'description'           => __( 'Ad Campaign Embeds', 'adscampaignpro' ),
            'labels'                => $labels,
            'supports'              => array( 'title', 'editor' ), // 'editor' is used for post_content
            'hierarchical'          => false,
            'public'                => false, // Not public-facing, only via shortcode
            'show_ui'               => true,
            'show_in_menu'          => true,
            'menu_position'         => 25,
            'menu_icon'             => 'dashicons-chart-area',
            'show_in_admin_bar'     => true,
            'show_in_nav_menus'     => false,
            'can_export'            => true,
            'has_archive'           => false,
            'exclude_from_search'   => true,
            'publicly_queryable'    => false,
            'capability_type'       => 'post',
            'show_in_rest'          => true, // For Gutenberg
        );
        register_post_type( 'adcp_campaign', $args );
    }
}