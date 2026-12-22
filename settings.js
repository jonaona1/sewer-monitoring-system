module.exports = {
    uiPort: process.env.PORT || 1880,
    uiHost: '127.0.0.1',
    flowFile: 'flows.json',
    credentialSecret: false, // no passwords are stored in the flow
    telemetry: { enabled: false },
    flowFilePretty: true,
    MW_CONTRIB_AMQP_USERNAME: process.env.RABBITMQ_USER || 'guest',
    MW_CONTRIB_AMQP_PASSWORD: process.env.RABBITMQ_PASSWORD || 'guest'
}
