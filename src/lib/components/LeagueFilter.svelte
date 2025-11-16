<script>
  export let leagues = [];
  export let selectedLeagues = [];
  export let season = '2025';
  export let teamsPerLeague = 5;
  
  let showFilters = true;
  
  /**
   * @param {any} code
   */
  function toggleLeague(code) {
    if (selectedLeagues.includes(code)) {
      selectedLeagues = selectedLeagues.filter(c => c !== code);
    } else {
      selectedLeagues = [...selectedLeagues, code];
    }
  }
</script>

<div class="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-8 border border-white/20 shadow-2xl">
  <button
    on:click={() => showFilters = !showFilters}
    class="flex items-center gap-2 text-white font-semibold mb-4 hover:text-purple-300 transition-colors"
  >
    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
    </svg>
    Filters
    <svg class="w-5 h-5 transition-transform {showFilters ? 'rotate-180' : ''}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
    </svg>
  </button>

  {#if showFilters}
    <div class="space-y-6 animate-fade-in">
      <!-- League Selection -->
      <div>
        <!-- svelte-ignore a11y_label_has_associated_control -->
        <label class="text-white font-semibold mb-3 block">Select Leagues</label>
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {#each leagues as league (league.code)}
            <button
              on:click={() => toggleLeague(league.code)}
              class="p-4 rounded-xl font-medium transition-all transform hover:scale-105 {
                selectedLeagues.includes(league.code)
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }"
            >
              <div class="text-sm font-bold">{league.name}</div>
              <div class="text-xs opacity-80">{league.country}</div>
            </button>
          {/each}
        </div>
      </div>

      <!-- Season & Teams -->
      <div class="grid md:grid-cols-2 gap-4">
        <div>
          <!-- svelte-ignore a11y_label_has_associated_control -->
          <label class="text-white font-semibold mb-2 block">Season</label>
          <input
            type="number"
            bind:value={season}
            class="w-full px-4 py-3 rounded-xl bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-500"
            min="2020"
            max="2030"
          />
        </div>
        <div>
          <!-- svelte-ignore a11y_label_has_associated_control -->
          <label class="text-white font-semibold mb-2 block">Teams per League</label>
          <input
            type="number"
            bind:value={teamsPerLeague}
            class="w-full px-4 py-3 rounded-xl bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-500"
            min="1"
            max="20"
          />
        </div>
      </div>
    </div>
  {/if}
</div>