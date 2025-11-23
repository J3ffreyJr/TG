<template>
  <div v-if="movie">
    <h2>{{ movie.short.name }}</h2>
    <img :src="movie.short.image" width="200" />

    <p><strong>Ano:</strong> {{ movie.short.datePublished }}</p>
    <p><strong>Descrição:</strong> {{ movie.short.description }}</p>
  </div>
</template>

<script>
import api from "../api";

export default {
  props: ["id"],

  data() {
    return { movie: null };
  },

  async mounted() {
    this.movie = await api.getMovie(this.id);
  }
};
</script>
