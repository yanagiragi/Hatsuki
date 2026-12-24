const { SelectDecorType, ListByDecorType } = require('../Plugins/Pikmin')

async function handler (msg, match, config, bot) {
    const keyword = match?.[1]?.trim()
    return SelectDecorType(bot, msg, keyword, '/pkmlist', decorType => ListByDecorType(bot, msg, msg.from.id, decorType))
}

module.exports = {
    isAdminCommand: false,
    matches: [
        /^\/pkmlist(?:\s+(.*))?$/
    ],
    enableConfig: 'PikminBloom.Enabled',
    descriptions: ['pkmlist - list pikmin bloom entry, or search decor type by /pkmlist $KEYWORD'],
    handler
}
