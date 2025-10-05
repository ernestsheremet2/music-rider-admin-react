export enum ConnectionType {
  XLR = 'xlr',
  JACK = 'jack',
  MINI_JACK = 'miniJack',
  RCA = 'rca'
}

export const ConnectionTypeLabels: Record<ConnectionType, string> = {
  [ConnectionType.XLR]: 'XLR',
  [ConnectionType.JACK]: 'Jack',
  [ConnectionType.MINI_JACK]: 'Mini-Jack',
  [ConnectionType.RCA]: 'RCA'
};
