export enum ConnectionType {
  XLR_MALE = 'xlrMale',
  XLR_FEMALE = 'xlrFemale',
  JACK_MALE = 'jackMale',
  JACK_FEMALE = 'jackFemale',
  MINI_JACK_MALE = 'miniJackMale',
  MINI_JACK_FEMALE = 'miniJackFemale',
  RCA_MALE = 'rcaMale',
  RCA_FEMALE = 'rcaFemale'
}

export const ConnectionTypeLabels: Record<ConnectionType, string> = {
  [ConnectionType.XLR_MALE]: 'XLR Male',
  [ConnectionType.XLR_FEMALE]: 'XLR Female',
  [ConnectionType.JACK_MALE]: 'Jack Male',
  [ConnectionType.JACK_FEMALE]: 'Jack Female',
  [ConnectionType.MINI_JACK_MALE]: 'Mini-Jack Male',
  [ConnectionType.MINI_JACK_FEMALE]: 'Mini-Jack Female',
  [ConnectionType.RCA_MALE]: 'RCA Male',
  [ConnectionType.RCA_FEMALE]: 'RCA Female'
};
