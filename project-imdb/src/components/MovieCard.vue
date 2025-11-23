<template>
  <div class="card">
    <img :src="movie['#IMG_POSTER']" width="120" />

    <div>
      <h3>{{ movie['#TITLE'] }}</h3>
      <p>Ano: {{ movie['#YEAR'] }}</p>

      <router-link :to="'/movie/' + movie['#IMDB_ID']">
        Ver detalhes
      </router-link>
    </div>
  </div>
</template>

<script>
export default {
  props: ["movie"]
};
</script>

<style>
.card {
  display: flex;
  gap: 15px;
  border: 1px solid #ccc;
  padding: 10px;
  margin-bottom: 15px;
}
</style>
