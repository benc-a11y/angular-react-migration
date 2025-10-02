import angular from 'angular';
import { reactToAngularComponent } from '../../services/AngularReactHelper';
import CommentCounter from './presenter';

module.exports = angular.module('ngReactExample.commentCounter', [
]).component('commentCounter', reactToAngularComponent(CommentCounter));
