const size = {
  mobile: "320px",
  maxMobile: "659px",
  tablet: "660px",
  maxTablet: "1199px",
  desktop: "1200px",
};

export const device = {
  mobile: `(min-width: ${size.mobile})`,
  maxMobile: `(max-width: ${size.maxMobile})`,
  tablet: `(min-width: ${size.tablet})`,
  maxTablet: `(max-width: ${size.maxTablet})`,
  desktop: `(min-width: ${size.desktop})`,
};

export const resolutions = {
  mobile: `${device.mobile} and ${device.maxMobile}`,
  tablet: `${device.tablet} and ${device.maxTablet}`,
  desktop: `${device.desktop}`,
};
