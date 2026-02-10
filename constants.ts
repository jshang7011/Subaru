import { CarData, WiperPosition } from './types';

// Data reflects typical fits for SCI Wiper Blades (SOA591 series)
export const CAR_DATABASE: CarData = {
  ascent: {
    id: 'ascent',
    name: 'Ascent',
    years: [
      {
        yearRange: '2019-2025',
        parts: [
          { id: 'asc-19-d', position: WiperPosition.DRIVER, size: '26"', type: 'Beam Blade', partNumber: 'SOA591U426', price: 29.95 },
          { id: 'asc-19-p', position: WiperPosition.PASSENGER, size: '20"', type: 'Beam Blade', partNumber: 'SOA591U420', price: 24.95 },
          { id: 'asc-19-r', position: WiperPosition.REAR, size: '14"', type: 'Rear Blade', partNumber: 'SOA591R614', price: 19.95 }
        ]
      }
    ]
  },
  brz: {
    id: 'brz',
    name: 'BRZ',
    years: [
      {
        yearRange: '2022-2025',
        parts: [
          { id: 'brz-22-d', position: WiperPosition.DRIVER, size: '22"', type: 'Beam Blade', partNumber: 'SOA591U422', price: 26.95 },
          { id: 'brz-22-p', position: WiperPosition.PASSENGER, size: '20"', type: 'Beam Blade', partNumber: 'SOA591U420', price: 24.95 }
        ]
      },
      {
        yearRange: '2013-2020',
        parts: [
          { id: 'brz-13-d', position: WiperPosition.DRIVER, size: '22"', type: 'Beam Blade', partNumber: 'SOA591U422', price: 26.95 },
          { id: 'brz-13-p', position: WiperPosition.PASSENGER, size: '20"', type: 'Beam Blade', partNumber: 'SOA591U420', price: 24.95 }
        ]
      }
    ]
  },
  crosstrek: {
    id: 'crosstrek',
    name: 'Crosstrek (XV)',
    years: [
      {
        yearRange: '2018-2023',
        parts: [
          { id: 'ct-18-d', position: WiperPosition.DRIVER, size: '26"', type: 'Beam Blade', partNumber: 'SOA591U426', price: 29.95 },
          { id: 'ct-18-p', position: WiperPosition.PASSENGER, size: '16"', type: 'Beam Blade', partNumber: 'SOA591U416', price: 22.95 },
          { id: 'ct-18-r', position: WiperPosition.REAR, size: '12"', type: 'Rear Blade', partNumber: 'SOA591R612', price: 18.95 }
        ]
      },
      {
        yearRange: '2013-2017',
        parts: [
          { id: 'ct-13-d', position: WiperPosition.DRIVER, size: '26"', type: 'Beam Blade', partNumber: 'SOA591U426', price: 29.95 },
          { id: 'ct-13-p', position: WiperPosition.PASSENGER, size: '16"', type: 'Beam Blade', partNumber: 'SOA591U416', price: 22.95 },
          { id: 'ct-13-r', position: WiperPosition.REAR, size: '12"', type: 'Rear Blade', partNumber: 'SOA591R612', price: 18.95 }
        ]
      }
    ]
  },
  forester: {
    id: 'forester',
    name: 'Forester',
    years: [
      {
        yearRange: '2019-2025',
        parts: [
          { id: 'for-19-d', position: WiperPosition.DRIVER, size: '26"', type: 'Beam Blade', partNumber: 'SOA591U426', price: 29.95 },
          { id: 'for-19-p', position: WiperPosition.PASSENGER, size: '17"', type: 'Beam Blade', partNumber: 'SOA591U417', price: 23.95 },
          { id: 'for-19-r', position: WiperPosition.REAR, size: '14"', type: 'Rear Blade', partNumber: 'SOA591R614', price: 19.95 }
        ]
      },
      {
        yearRange: '2014-2018',
        parts: [
          { id: 'for-14-d', position: WiperPosition.DRIVER, size: '26"', type: 'Beam Blade', partNumber: 'SOA591U426', price: 29.95 },
          { id: 'for-14-p', position: WiperPosition.PASSENGER, size: '17"', type: 'Beam Blade', partNumber: 'SOA591U417', price: 23.95 },
          { id: 'for-14-r', position: WiperPosition.REAR, size: '14"', type: 'Rear Blade', partNumber: 'SOA591R614', price: 19.95 }
        ]
      },
      {
        yearRange: '2009-2013',
        parts: [
          { id: 'for-09-d', position: WiperPosition.DRIVER, size: '24"', type: 'Beam Blade', partNumber: 'SOA591U424', price: 27.95 },
          { id: 'for-09-p', position: WiperPosition.PASSENGER, size: '19"', type: 'Beam Blade', partNumber: 'SOA591U419', price: 24.95 },
          { id: 'for-09-r', position: WiperPosition.REAR, size: '14"', type: 'Rear Blade', partNumber: 'SOA591R614', price: 19.95 }
        ]
      }
    ]
  },
  impreza: {
    id: 'impreza',
    name: 'Impreza',
    years: [
      {
        yearRange: '2017-2024',
        parts: [
          { id: 'imp-17-d', position: WiperPosition.DRIVER, size: '26"', type: 'Beam Blade', partNumber: 'SOA591U426', price: 29.95 },
          { id: 'imp-17-p', position: WiperPosition.PASSENGER, size: '16"', type: 'Beam Blade', partNumber: 'SOA591U416', price: 22.95 },
          { id: 'imp-17-r', position: WiperPosition.REAR, size: '12"', type: 'Rear Blade (Hatch)', partNumber: 'SOA591R612', price: 18.95 }
        ]
      },
      {
        yearRange: '2012-2016',
        parts: [
          { id: 'imp-12-d', position: WiperPosition.DRIVER, size: '26"', type: 'Beam Blade', partNumber: 'SOA591U426', price: 29.95 },
          { id: 'imp-12-p', position: WiperPosition.PASSENGER, size: '16"', type: 'Beam Blade', partNumber: 'SOA591U416', price: 22.95 },
          { id: 'imp-12-r', position: WiperPosition.REAR, size: '12"', type: 'Rear Blade (Hatch)', partNumber: 'SOA591R612', price: 18.95 }
        ]
      },
      {
        yearRange: '2008-2011',
        parts: [
          { id: 'imp-08-d', position: WiperPosition.DRIVER, size: '24"', type: 'Beam Blade', partNumber: 'SOA591U424', price: 27.95 },
          { id: 'imp-08-p', position: WiperPosition.PASSENGER, size: '16"', type: 'Beam Blade', partNumber: 'SOA591U416', price: 22.95 },
          { id: 'imp-08-r', position: WiperPosition.REAR, size: '14"', type: 'Rear Blade (Hatch)', partNumber: 'SOA591R614', price: 19.95 }
        ]
      }
    ]
  },
  legacy: {
    id: 'legacy',
    name: 'Legacy',
    years: [
      {
        yearRange: '2020-2025',
        parts: [
          { id: 'leg-20-d', position: WiperPosition.DRIVER, size: '26"', type: 'Beam Blade', partNumber: 'SOA591U426', price: 29.95 },
          { id: 'leg-20-p', position: WiperPosition.PASSENGER, size: '18"', type: 'Beam Blade', partNumber: 'SOA591U418', price: 24.95 }
        ]
      },
      {
        yearRange: '2015-2019',
        parts: [
          { id: 'leg-15-d', position: WiperPosition.DRIVER, size: '26"', type: 'Beam Blade', partNumber: 'SOA591U426', price: 29.95 },
          { id: 'leg-15-p', position: WiperPosition.PASSENGER, size: '17"', type: 'Beam Blade', partNumber: 'SOA591U417', price: 23.95 }
        ]
      },
      {
        yearRange: '2010-2014',
        parts: [
          { id: 'leg-10-d', position: WiperPosition.DRIVER, size: '26"', type: 'Beam Blade', partNumber: 'SOA591U426', price: 29.95 },
          { id: 'leg-10-p', position: WiperPosition.PASSENGER, size: '19"', type: 'Beam Blade', partNumber: 'SOA591U419', price: 24.95 }
        ]
      }
    ]
  },
  outback: {
    id: 'outback',
    name: 'Outback',
    years: [
      {
        yearRange: '2020-2025',
        parts: [
          { id: 'out-20-d', position: WiperPosition.DRIVER, size: '26"', type: 'Beam Blade', partNumber: 'SOA591U426', price: 29.95 },
          { id: 'out-20-p', position: WiperPosition.PASSENGER, size: '18"', type: 'Beam Blade', partNumber: 'SOA591U418', price: 24.95 },
          { id: 'out-20-r', position: WiperPosition.REAR, size: '14"', type: 'Rear Blade', partNumber: 'SOA591R614', price: 19.95 }
        ]
      },
      {
        yearRange: '2015-2019',
        parts: [
          { id: 'out-15-d', position: WiperPosition.DRIVER, size: '26"', type: 'Beam Blade', partNumber: 'SOA591U426', price: 29.95 },
          { id: 'out-15-p', position: WiperPosition.PASSENGER, size: '17"', type: 'Beam Blade', partNumber: 'SOA591U417', price: 23.95 },
          { id: 'out-15-r', position: WiperPosition.REAR, size: '14"', type: 'Rear Blade', partNumber: 'SOA591R614', price: 19.95 }
        ]
      },
      {
        yearRange: '2010-2014',
        parts: [
          { id: 'out-10-d', position: WiperPosition.DRIVER, size: '26"', type: 'Beam Blade', partNumber: 'SOA591U426', price: 29.95 },
          { id: 'out-10-p', position: WiperPosition.PASSENGER, size: '19"', type: 'Beam Blade', partNumber: 'SOA591U419', price: 24.95 },
          { id: 'out-10-r', position: WiperPosition.REAR, size: '14"', type: 'Rear Blade', partNumber: 'SOA591R614', price: 19.95 }
        ]
      }
    ]
  },
  solterra: {
    id: 'solterra',
    name: 'Solterra',
    years: [
      {
        yearRange: '2023-2025',
        parts: [
          { id: 'sol-23-d', position: WiperPosition.DRIVER, size: '26"', type: 'Beam Blade', partNumber: 'SOA591U426', price: 29.95 },
          { id: 'sol-23-p', position: WiperPosition.PASSENGER, size: '16"', type: 'Beam Blade', partNumber: 'SOA591U416', price: 22.95 },
          { id: 'sol-23-r', position: WiperPosition.REAR, size: '12"', type: 'Rear Blade', partNumber: 'SOA591R612', price: 18.95 }
        ]
      }
    ]
  },
  wrx: {
    id: 'wrx',
    name: 'WRX / STI',
    years: [
      {
        yearRange: '2022-2025',
        parts: [
          { id: 'wrx-22-d', position: WiperPosition.DRIVER, size: '26"', type: 'Beam Blade', partNumber: 'SOA591U426', price: 29.95 },
          { id: 'wrx-22-p', position: WiperPosition.PASSENGER, size: '16"', type: 'Beam Blade', partNumber: 'SOA591U416', price: 22.95 }
        ]
      },
      {
        yearRange: '2015-2021',
        parts: [
          { id: 'wrx-15-d', position: WiperPosition.DRIVER, size: '26"', type: 'Beam Blade', partNumber: 'SOA591U426', price: 29.95 },
          { id: 'wrx-15-p', position: WiperPosition.PASSENGER, size: '16"', type: 'Beam Blade', partNumber: 'SOA591U416', price: 22.95 }
        ]
      },
      {
        yearRange: '2008-2014',
        parts: [
          { id: 'wrx-08-d', position: WiperPosition.DRIVER, size: '24"', type: 'Beam Blade', partNumber: 'SOA591U424', price: 27.95 },
          { id: 'wrx-08-p', position: WiperPosition.PASSENGER, size: '16"', type: 'Beam Blade', partNumber: 'SOA591U416', price: 22.95 }
        ]
      }
    ]
  }
};