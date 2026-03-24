<script setup lang="ts">
import { getExtensionName } from '@subPkg/shared';

const name = getExtensionName();
</script>

<template>
  <div class="p-4">
    <h1 class="text-xl font-bold">{{ name }}</h1>
    <p class="mt-2 text-gray-500">
      Webview is working. Edit this page at
      <code>packages/webview/src/views/Home.vue</code>
    </p>
  </div>
</template>
