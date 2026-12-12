<script setup>
import DetalheDaPalavra from './DetalheDaPalavra.vue'
import Card from '../elements/Card.vue'
import Pilula from '../elements/Pilula.vue'
</script>

<template>
  <div>
    <Card>
      <template #title>
        <Pilula>A - Z</Pilula>
      </template>
    </Card>
    <Card>
      <template #title>
        <Pilula>&#x1F4D6;&#xFE0E; 0 / 0</Pilula>
      </template>
    </Card>
    <DetalheDaPalavra />
  </div>
</template>
