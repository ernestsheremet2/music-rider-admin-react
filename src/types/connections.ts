export enum ConnectionType {
    XLR = 'xlr',
    JACK = 'jack',
    MINI_JACK = 'miniJack',
    RCA = 'rca'

//   XLR = 'XLR',
//   Jack = 'jack',
//   Speakon = 'speakon',
//   Powercon = 'powercon',
//   IEC = 'IEC',
//   Optical = 'optical',
//   Other = 'other'
}

export type ConnectionInputs = Record<ConnectionType, number>;
export type ConnectionOutputs = Record<ConnectionType, number>;

export const ConnectionTypeLabels: Record<ConnectionType, string> = {
      [ConnectionType.XLR]: 'XLR',
      [ConnectionType.JACK]: 'Jack',
      [ConnectionType.MINI_JACK]: 'mini Jack',
      [ConnectionType.RCA]: 'RCA'
      //
        //   [ConnectionType.XLR]: 'XLR',
        //   [ConnectionType.Jack]: 'Jack',
        //   [ConnectionType.Speakon]: 'Speakon',
        //   [ConnectionType.Powercon]: 'Powercon',
        //   [ConnectionType.IEC]: 'IEC',
        //   [ConnectionType.Optical]: 'Optical',
        //   [ConnectionType.Other]: 'Other'
};