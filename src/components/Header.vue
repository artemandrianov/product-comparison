<script setup lang="ts">
function goTo(url: string) {
  window.location.href = url
}
</script>

<template>
    <header>
      <div class="content flex-group flow">
        <h1 class="header-title">
        Каталог
        </h1>
        <div class="header-nav">
          <button
            class="nav-text"
            @click="goTo('http://сравни.com')"
          >
            СРАВНЕНИЕ
          </button>

          <button
            class="nav-text"
            @click="goTo('https://hh.ru/resume/efd91aa8ff0bac81800039ed1f345a5843776c?from=share_ios')"
          >
            Личный кабинет
          </button>
          <img src="@/assets/svg/login.svg" alt="Login" class="login-icon" />
        </div>
      </div>
    </header>
</template>

<style scoped>
header {
  display: grid;
  border-bottom: 1px solid #A6A5A9;
}

header > div {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-block: var(--space-m);
}

.header-title {
  font-size: var(--font-size-0);
  color: var(--clr-accent-blue);
}

.header-nav {
  display: flex;
  align-items: center;
  gap: var(--space-s);
}

.nav-text {
  font-size: var(--font-size--2);
  color: var(--clr-nav-text);
  font-weight: 900;
  line-height: 100%;
  letter-spacing: 0%;
  text-transform: uppercase;
  background: none;
  border: none;
  cursor: pointer;
}
</style>