import angular from 'angular';

const setupRoutes = ($stateProvider) => {
    $stateProvider
        .state('home', {
            url: '/',
            resolve: {
                comments: (CommentService) => CommentService.queryComments(),
                authors: (AuthorService) => AuthorService.queryAuthors(),
            },
            controllerAs: '$ctrl',
            controller: function (comments) {
                this.comments = comments;
            },
            template: `
                <app-header title="'Hello World!'"></app-header>
                <comment-counter comments="$ctrl.comments"></comment-counter>
                <comment-list comments="$ctrl.comments"></comment-list>
                <app-footer></app-footer>
            `,
        });
};

const enableHtml5Mode = ($locationProvider) => {
    $locationProvider.html5Mode({ enabled: true });
};

module.exports = angular.module('ngReactExample', [
    require('angular-ui-router'),
    require('./services/CommentService').name,
    require('./services/AuthorService').name,
    require('./components/CommentList').name,
    require('./components/Header').name,
    require('./components/Footer').name,
    require('./components/CommentCounter').name,
])
    .config(enableHtml5Mode)
    .config(setupRoutes);

