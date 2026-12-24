const { SelectDecorType, SendPikminOptions } = require('../Plugins/Pikmin')

async function handler (msg, match, config, bot) {
    const keyword = match?.[1]?.trim()
    return SelectDecorType(bot, msg, keyword, '/pkmi', decorType => SendPikminOptions(bot, msg, '/pkmi', decorType))
}

module.exports = {
    isAdminCommand: false,
    matches: [
        /^\/pkmi(?:\s+(.*))?$/
    ],
    enableConfig: 'PikminBloom.Enabled',
    descriptions: ['pkmi - Add pikmin bloom entry interactive, or search decor type by /pkmi $KEYWORD'],
    handler
}
