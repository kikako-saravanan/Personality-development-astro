<!--
  BookRating.vue - Vue 3 Component
  
  This is a Vue component to demonstrate Astro's multi-framework support!
  
  Feature: Star Rating System for Books
  - Click stars to rate a book (1-5 stars)
  - Shows average rating
  - Persists ratings in localStorage
  - Displays total number of ratings
  
  Why Vue for this feature?
  - Vue's reactivity is perfect for ratings
  - Simpler syntax than React for simple interactions
  - Demonstrates Astro can use ANY framework
-->

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';

// Props from Astro
interface Props {
  bookId: string;
  bookTitle: string;
}

const props = defineProps<Props>();

// State
const currentRating = ref(0);
const hoveredRating = ref(0);
const userRating = ref(0);
const totalRatings = ref(0);
const averageRating = ref(0);

// Computed
const displayRating = computed(() => hoveredRating.value || currentRating.value);

// Load ratings from localStorage
onMounted(() => {
  const savedData = localStorage.getItem(`rating-${props.bookId}`);
  if (savedData) {
    const data = JSON.parse(savedData);
    userRating.value = data.userRating || 0;
    totalRatings.value = data.totalRatings || 0;
    averageRating.value = data.averageRating || 0;
    currentRating.value = userRating.value;
  }
});

// Methods
const setRating = (rating: number) => {
  userRating.value = rating;
  currentRating.value = rating;
  
  // Calculate new average
  totalRatings.value += 1;
  averageRating.value = ((averageRating.value * (totalRatings.value - 1)) + rating) / totalRatings.value;
  
  // Save to localStorage
  const data = {
    userRating: userRating.value,
    totalRatings: totalRatings.value,
    averageRating: averageRating.value,
  };
  localStorage.setItem(`rating-${props.bookId}`, JSON.stringify(data));
};

const hoverStar = (rating: number) => {
  hoveredRating.value = rating;
};

const resetHover = () => {
  hoveredRating.value = 0;
};
</script>

<template>
  <div class="book-rating">
    <!-- Rating Display -->
    <div class="rating-header">
      <span class="book-title">{{ bookTitle }}</span>
      <div v-if="totalRatings > 0" class="average-rating">
        <span class="avg-stars">★ {{ averageRating.toFixed(1) }}</span>
        <span class="rating-count">({{ totalRatings }} {{ totalRatings === 1 ? 'rating' : 'ratings' }})</span>
      </div>
    </div>

    <!-- Star Rating Input -->
    <div class="stars-container">
      <div class="stars">
        <button
          v-for="star in 5"
          :key="star"
          @click="setRating(star)"
          @mouseenter="hoverStar(star)"
          @mouseleave="resetHover"
          :class="['star', { filled: star <= displayRating }]"
          :aria-label="`Rate ${star} stars`"
        >
          ★
        </button>
      </div>
      <span class="rating-label">
        {{ userRating > 0 ? `You rated: ${userRating} stars` : 'Click to rate' }}
      </span>
    </div>

    <!-- Vue Badge -->
    <!-- <div class="framework-badge">
      <span class="badge">⚡ Built with Vue.js</span>
    </div> -->
  </div>
</template>

<style scoped>
.book-rating {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(102, 126, 234, 0.3);
  margin: 1rem 0;
}

.rating-header {
  margin-bottom: 1rem;
}

.book-title {
  display: block;
  font-size: 1.125rem;
  font-weight: 600;
  color: white;
  margin-bottom: 0.5rem;
}

.average-rating {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.avg-stars {
  font-size: 1.25rem;
  font-weight: bold;
  color: #fbbf24;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

.rating-count {
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.8);
}

.stars-container {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.stars {
  display: flex;
  gap: 0.25rem;
}

.star {
  background: none;
  border: none;
  font-size: 2rem;
  cursor: pointer;
  color: rgba(255, 255, 255, 0.3);
  transition: all 0.2s ease;
  padding: 0;
  line-height: 1;
}

.star:hover {
  transform: scale(1.2);
}

.star.filled {
  color: #fbbf24;
  text-shadow: 0 2px 8px rgba(251, 191, 36, 0.5);
}

.rating-label {
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.9);
  font-weight: 500;
}

.framework-badge {
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
}

.badge {
  display: inline-block;
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.9);
  background: rgba(255, 255, 255, 0.1);
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-weight: 600;
  backdrop-filter: blur(10px);
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
  .book-rating {
    box-shadow: 0 4px 16px rgba(102, 126, 234, 0.5);
  }
}
</style>