<?php
/**
 * Plugin Name: Torrijal Bench
 * Description: Carga los estilos y las fuentes de la web de prueba Torrijal (EmDash frente a Bricks).
 * Version: 1.0.0
 */
defined( 'ABSPATH' ) || exit;

add_action( 'wp_enqueue_scripts', function () {
	$css = 'torrijal.css';
	wp_enqueue_style( 'torrijal', plugins_url( $css, __FILE__ ), array(), (string) filemtime( plugin_dir_path( __FILE__ ) . $css ) );
}, 20 );

add_action( 'wp_head', function () {
	printf( '<link rel="preload" href="%s" as="font" type="font/woff2" crossorigin>' . "\n", esc_url( plugins_url( 'fonts/alegreya-sans-latin-800-normal.woff2', __FILE__ ) ) );
}, 1 );

// La web de prueba no debe indexarse, igual que la de EmDash.
add_filter( 'wp_robots', 'wp_robots_no_robots' );
