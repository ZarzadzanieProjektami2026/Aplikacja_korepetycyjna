<template>
    <button class="filter-view-btn" :class="{ active: active }"type="button" @click="emit('click')">
        <span class="filter-btn-text">{{ text }}</span>
        <span class="filter-number">( {{ number }} )</span>

    </button>

</template>

<script setup lang="ts">
    defineProps({
        text: {
            type: String,
            required: true
        },
        number: {
            type: Number,
            required: true
        },
        active: {
            type: Boolean
        }
    })

    const emit = defineEmits<{
        click: [];
    }>()
</script>

<style scoped>
    .filter-view-btn {
        height: 50px;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 20px;
        border: none;
        border-radius: 40px;
        background: var(--light-green);
        cursor: pointer;
        font-size: 16px;
    }

    .filter-view-btn:hover {
        border-bottom: 5px solid var(--green);
    }

    .filter-view-btn.active {
        background: var(--green);
    }

    .filter-view-btn.active:hover {
        border-bottom: 5px solid var(--purple);
    }
</style>