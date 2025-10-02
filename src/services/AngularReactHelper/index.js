import angular from 'angular';
import ReactDOM from 'react-dom';
import React from 'react';
import { mapValues } from 'lodash';
import ServiceProvider from '../ServiceProvider';

function toBindings(propTypes) {
    return mapValues(propTypes, () => '<');
}

function toProps(propTypes, controller) {
    return mapValues(propTypes, (val, key) => {
        return controller[key];
    });
}

export function getAngularService(document, name) {
    const injector = angular.element(document.body).injector() || {};
    return injector.get(name);
}

export function reactToAngularComponent(Component) {
    const { propTypes = {} } = Component;
    return {
        bindings: toBindings(propTypes),
        controller: /*@ngInject*/ function controller($scope, $element) {
            this.$onChanges = () => {
                const WrappedComponent = (
                    <ServiceProvider>
                        <Component { ...toProps(propTypes, this) } />
                    </ServiceProvider>
                );
                ReactDOM.render(WrappedComponent, $element[0]);
            };
            this.$onDestroy = () => ReactDOM.unmountComponentAtNode($element[0]);
        },
    };
}

