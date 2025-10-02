import angular from 'angular';
import { reactToAngularComponent } from '../../services/AngularReactHelper';
import Header from './presenter';

module.exports = angular.module('ngReactExample.header', [
]).component('appHeader', reactToAngularComponent(Header));
