import { createRouter, createWebHistory } from "vue-router";

import Home from "./views/Home.vue";
import MovieDetails from "./views/MovieDetails.vue";

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", component: Home },
    { path: "/movie/:id", component: MovieDetails, props: true }
  ]
});
