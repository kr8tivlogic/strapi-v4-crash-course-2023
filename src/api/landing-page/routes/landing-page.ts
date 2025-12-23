/**
 * landing-page router
 */

/*
import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::landing-page.landing-page');
*/

const { createCoreRouter } = require('@strapi/strapi').factories;

module.exports = createCoreRouter('api::landing-page.landing-page', {
    config: {
        find: {
            middlewares: ['api::landing-page.landing-page-populate'],
        },
        findOne: {
            middlewares: ['api::landing-page.landing-page-populate'],
        },
    },
});