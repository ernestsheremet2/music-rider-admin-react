export enum ConnectionType {
  XLR_MALE = 'XLR_MALE',
  XLR_FEMALE = 'XLR_FEMALE',
  JACK_MALE = 'JACK_MALE',
  JACK_FEMALE = 'JACK_FEMALE',
  MINI_JACK_MALE = 'MINI_JACK_MALE',
  MINI_JACK_FEMALE = 'MINI_JACK_FEMALE',
  RCA_MALE = 'RCA_MALE',
  RCA_FEMALE = 'RCA_FEMALE'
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
