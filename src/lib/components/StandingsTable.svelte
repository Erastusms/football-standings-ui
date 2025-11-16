<script>
  export let standings;
  // svelte-ignore export_let_unused
    export let selectedLeagues;
  
  /**
   * @param {any[]} stats
   * @param {string} name
   */
  function getStatValue(stats, name) {
    const stat = stats.find(s => s.name === name);
    return stat ? stat.value : 0;
  }
  
  // Sort by points descending, then by goal difference
  $: sortedStandings = [...standings].sort((a, b) => {
    const ptsA = getStatValue(a.stats, 'points');
    const ptsB = getStatValue(b.stats, 'points');
    if (ptsB !== ptsA) return ptsB - ptsA;
    
    const gdA = getStatValue(a.stats, 'pointDifferential');
    const gdB = getStatValue(b.stats, 'pointDifferential');
    return gdB - gdA;
  });
  
  // Get unique leagues untuk display di header
  $: uniqueLeagues = [...new Set(standings.map(item => item.leagueInfo.leagueName))];
</script>

<div class="bg-white/10 backdrop-blur-lg rounded-2xl overflow-hidden border border-white/20 shadow-2xl animate-slide-up">
  <!-- Combined Header -->
  <div class="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-4">
    <h2 class="text-2xl font-bold text-white flex items-center gap-2">
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
      Combined Standings
    </h2>
    <p class="text-purple-100 text-sm mt-1">
      {uniqueLeagues.join(' • ')}
    </p>
  </div>

  <!-- Table -->
  <div class="overflow-x-auto">
    <table class="w-full">
      <thead>
        <tr class="bg-white/5 text-purple-200 text-sm">
          <th class="px-4 py-3 text-left">Pos</th>
          <th class="px-4 py-3 text-left">Team</th>
          <th class="px-4 py-3 text-left">League</th>
          <th class="px-4 py-3 text-center">MP</th>
          <th class="px-4 py-3 text-center">W</th>
          <th class="px-4 py-3 text-center">D</th>
          <th class="px-4 py-3 text-center">L</th>
          <th class="px-4 py-3 text-center">GF</th>
          <th class="px-4 py-3 text-center">GA</th>
          <th class="px-4 py-3 text-center">GD</th>
          <th class="px-4 py-3 text-center font-bold">Pts</th>
        </tr>
      </thead>
      <tbody>
        {#each sortedStandings as item, idx (item.team.id)}
          {@const stats = item.stats}
          {@const position = idx + 1}
          {@const isTopFour = position <= 4}
          
          <tr
            class="border-b border-white/10 hover:bg-white/10 transition-all group"
            style="animation: slideIn 0.5s ease-out {idx * 0.1}s both"
          >
            <td class="px-4 py-4">
              <div class="w-8 h-8 rounded-full flex items-center justify-center font-bold {
                isTopFour ? 'bg-green-500 text-white' : 'bg-white/20 text-white'
              }">
                {position}
              </div>
            </td>
            <td class="px-4 py-4">
              <div class="flex items-center gap-3">
                <img
                  src={item.team.logos[0].href}
                  alt={item.team.name}
                  class="w-10 h-10 object-contain group-hover:scale-110 transition-transform"
                />
                <div>
                  <div class="text-white font-semibold">{item.team.name}</div>
                  <div class="text-purple-300 text-sm">{item.team.abbreviation}</div>
                </div>
              </div>
            </td>
            <td class="px-4 py-4">
              <div class="text-xs font-medium text-purple-300 bg-purple-900/30 px-2 py-1 rounded inline-block">
                {item.leagueInfo.leagueAbbreviation}
              </div>
            </td>
            <td class="px-4 py-4 text-center text-white">{getStatValue(stats, 'gamesPlayed')}</td>
            <td class="px-4 py-4 text-center text-green-400 font-semibold">{getStatValue(stats, 'wins')}</td>
            <td class="px-4 py-4 text-center text-yellow-400 font-semibold">{getStatValue(stats, 'ties')}</td>
            <td class="px-4 py-4 text-center text-red-400 font-semibold">{getStatValue(stats, 'losses')}</td>
            <td class="px-4 py-4 text-center text-white">{getStatValue(stats, 'pointsFor')}</td>
            <td class="px-4 py-4 text-center text-white">{getStatValue(stats, 'pointsAgainst')}</td>
            <td class="px-4 py-4 text-center text-white font-semibold">
              {getStatValue(stats, 'pointDifferential') >= 0 ? '+' : ''}
              {getStatValue(stats, 'pointDifferential')}
            </td>
            <td class="px-4 py-4 text-center">
              <div class="text-white font-bold text-lg bg-purple-600 rounded-lg px-3 py-1 inline-block">
                {getStatValue(stats, 'points')}
              </div>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>

  <!-- Legend -->
  {#if sortedStandings[0]?.note}
    <div class="px-6 py-3 bg-white/5 border-t border-white/10">
      <div class="flex items-center gap-2 text-sm text-purple-200">
        <div class="w-4 h-4 rounded-full bg-green-500"></div>
        <span>Top 4 positions</span>
      </div>
    </div>
  {/if}
</div>