export const TIME_INTERVAL_FILTER_CONSTANTS = {
  DEFAULT_START_TIME: '08:00',
  DEFAULT_END_TIME: '17:00',
  TIME_INTERVAL_OPTIONS: [
    { label: '30 minutes', value: 30 },
    { label: '1 hour', value: 60 },
    { label: '2 hours', value: 120 },
  ]
};
export const TIME_INTERVAL_FILTER_FORM_GROUP = {
  date: [new Date().toISOString().split('T')[0]],
  startTime: [TIME_INTERVAL_FILTER_CONSTANTS.DEFAULT_START_TIME],
  interval: [TIME_INTERVAL_FILTER_CONSTANTS.TIME_INTERVAL_OPTIONS[0].value]
};