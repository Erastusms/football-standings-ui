<script>
  import { onMount } from 'svelte';
  import Header from './lib/components/Header.svelte';
  import LeagueFilter from './lib/components/LeagueFilter.svelte';
  import StandingsTable from './lib/components/StandingsTable.svelte';
  import LoadingSpinner from './lib/components/LoadingSpinner.svelte';
  import EmptyState from './lib/components/EmptyState.svelte';
  import { fetchLeagues, fetchStandings } from './lib/utils/api';
  
  let leagues = [];
  let selectedLeagues = [];
  let season = '2025';
  let teamsPerLeague = 5;
  let standings = [];
  let loading = false;
  
  onMount(async () => {
    try {
      leagues = await fetchLeagues();
      if (leagues.length > 0) {
        selectedLeagues = [leagues[0].code];
      }
    } catch (err) {
      console.error('Error loading leagues:', err);
    }
  });
  
  $: if (selectedLeagues.length > 0 && season && teamsPerLeague) {
    loadStandings();
  }
  
  async function loadStandings() {
    console.log('loadStandings called with:', {
      selectedLeagues,
      season,
      teamsPerLeague
    });
    
    loading = true;
    try {
      standings = await fetchStandings(selectedLeagues, season, teamsPerLeague);
      console.log('Standings loaded successfully:', standings);
    } catch (err) {
      console.error('Error loading standings:', err);
      standings = [];
    } finally {
      loading = false;
    }
  }
  
  function groupByLeague() {
    const grouped = {};
    
    // Debug: cek apakah standings ada dan array
    if (!Array.isArray(standings) || standings.length === 0) {
      console.log('No standings data or not an array');
      return grouped;
    }
    
    standings.forEach(item => {
      // Debug: cek struktur item
      console.log('Processing item:', item);
      
      if (!item.leagueInfo || !item.leagueInfo.leagueCode) {
        console.warn('Invalid item structure:', item);
        return;
      }
      
      const league = item.leagueInfo.leagueCode;
      if (!grouped[league]) {
        grouped[league] = {
          info: item.leagueInfo,
          teams: []
        };
      }
      grouped[league].teams.push(item);
    });
    
    console.log('Grouped result:', grouped);
    return grouped;
  }
  
  $: groupedStandings = groupByLeague();
  $: hasData = standings.length > 0;
</script>

<div class="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
  <!-- Animated Background -->
  <div class="fixed inset-0 overflow-hidden pointer-events-none">
    <div class="absolute w-96 h-96 bg-purple-500/20 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
    <div class="absolute w-96 h-96 bg-blue-500/20 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse" style="animation-delay: 1s"></div>
  </div>

  <div class="relative z-10 container mx-auto px-4 py-8">
    <Header {season} />
    
    <LeagueFilter
      {leagues}
      bind:selectedLeagues
      bind:season
      bind:teamsPerLeague
    />

    {#if loading}
      <LoadingSpinner />
    {:else if !hasData}
      <EmptyState />
    {:else}
      <!-- Single Combined Table -->
      <StandingsTable {standings} {selectedLeagues} />
    {/if}
  </div>
</div>

<style>
  :global(body) {
    margin: 0;
    padding: 0;
  }
</style>