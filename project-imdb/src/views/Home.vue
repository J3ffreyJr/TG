<template>
  <div>
    <h2>Pesquisar Filmes</h2>

    <input v-model="query" placeholder="Título do filme" />
    <button @click="searchTitle">Pesquisar</button>

    <br><br>

    <input v-model="year" placeholder="Ano do filme" />
    <button @click="searchYear">Pesquisar por Ano</button>

    <h2>Resultados</h2>
    <div v-if="movies.length === 0">Nenhum resultado...</div>

    <MovieCard
      v-for="m in movies"
      :key="m["#IMDB_ID"]"
      :movie="m"
    />
  </div>
</template>

<script>
import api from "../api";
import MovieCard from "../components/MovieCard.vue";

export default {
  components: { MovieCard },

  data() {
    return {
      query: "",
      year: "",
      movies: []
    };
  },

  methods: {
    async searchTitle() {
      this.movies = await api.searchByTitle(this.query);
    },

    async searchYear() {
      this.movies = await api.searchByYear(this.year);
    }
  }
};
</script>
