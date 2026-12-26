// Defer registration until all ready listeners have installed their APIs.
Hooks.once('ready', () => {
  setTimeout(() => {
    const api = game.modules.get('kars-3d-support')?.api
    api?.registerAssets?.('kars-asset-pack', {
      'valeros': 'minis/iconics/Valeros.glb',
      'valeros-idle': 'minis/iconics/Valeros.glb',
      'merisiel': 'minis/iconics/Merisiel.glb',
      'merisiel-idle': 'minis/iconics/Merisiel.glb',
      'ezren': 'minis/iconics/Ezren.glb',
      'ezren-idle': 'minis/iconics/Ezren.glb',
      'kyra': 'minis/iconics/Kyra.glb',
      'kyra-idle': 'minis/iconics/Kyra.glb',
      'goblin': 'minis/goblins/Goblin.glb',
      'goblin-idle': 'minis/goblins/Goblin.glb',
      'goblin-viper': 'minis/goblins/Viper.glb',
      'goblin-viper-idle': 'minis/goblins/Viper.glb',
      'goblin-bulwark': 'minis/goblins/Bulwark.glb',
      'goblin-bulwark-idle': 'minis/goblins/Bulwark.glb',
      'goblin-nettle': 'minis/goblins/Nettle.glb',
      'goblin-nettle-idle': 'minis/goblins/Nettle.glb',
      'forest-troll': 'minis/monsters/ForestTroll.glb',
      'forest-troll-idle': 'minis/monsters/ForestTroll.glb',
      'manticore': 'minis/monsters/Manticore.glb',
      'manticore-idle': 'minis/monsters/Manticore.glb',
      'invidiak': 'minis/monsters/Invidiak.glb',
      'invidiak-idle': 'minis/monsters/Invidiak.glb'
    })
  }, 0)
})
