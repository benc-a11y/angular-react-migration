import angular from 'angular';
import { reactToAngularComponent } from '../../services/AngularReactHelper';
import Footer from './presenter';

module.exports = angular.module('ngReactExample.footer', [
]).component('appFooter', reactToAngularComponent(Footer));
