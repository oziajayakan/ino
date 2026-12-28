<?php

use CodeIgniter\Router\RouteCollection;

/** @var RouteCollection $routes */
$routes->get('/', 'Home::index');
$routes->post('chat', 'Home::chat');
$routes->get('history', 'Home::history');
