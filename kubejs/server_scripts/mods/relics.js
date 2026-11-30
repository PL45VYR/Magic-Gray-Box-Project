let relic_ids = []

ServerEvents.tags('item', event => {
    // Relic List by Tag
    const relics = event.get('reliquified_artifacts:mimic_loot').getObjectIds()
    relics.forEach(relic => {
        relic_ids.push(relic.toString())
    })
})

ServerEvents.recipes(event => {
    // Reliquified Artifact Archaeology Recipes
    for (const item of relic_ids) {
        event.custom({
            "type": "betterarcheology:identifying",
            "ingredient": {
                "item": "betterarcheology:unidentified_artifact"
            },
            "result": {
                "id": item,
                "count": 1
            }
        })
    }
})