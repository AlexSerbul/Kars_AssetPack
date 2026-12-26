// Defer registration until all ready listeners have installed their APIs.
Hooks.once('ready', () => {
  setTimeout(() => {
    const api = game.modules.get('kars-3d-support')?.api
    api?.registerAssets?.('kars-asset-pack', {
      'valeros': 'minis/valeros/Valeros.glb',
      'valeros-idle': 'minis/valeros/Valeros.glb',
      'merisiel': 'minis/merisiel/Merisiel.glb',
      'merisiel-idle': 'minis/merisiel/Merisiel.glb',
      'ezren': 'minis/ezren/Ezren.glb',
      'ezren-idle': 'minis/ezren/Ezren.glb',
      'kyra': 'minis/kyra/Kyra.glb',
      'kyra-idle': 'minis/kyra/Kyra.glb'
    })
  }, 0)
})
