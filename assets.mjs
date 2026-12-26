// Defer registration until all ready listeners have installed their APIs.
Hooks.once('ready', () => {
  setTimeout(() => {
    const api = game.modules.get('kars-3d-support')?.api
    api?.registerAssets?.('kars-asset-pack', {
      valeros: 'minis/valeros/Valeros.glb',
      'valeros-idle': 'minis/valeros/Valeros.glb'
    })
  }, 0)
})
