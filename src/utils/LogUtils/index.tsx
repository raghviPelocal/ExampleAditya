const visibilityLevel = __DEV__;
export const errorLog = (msg: string) => {
  if (visibilityLevel) {
    console.log(
      `\n---------------START--------------------\n\n${msg}\n\n----------------END---------------------`,
    );
  }
};
export const warnLog = (msg: string) => {
  if (visibilityLevel) {
    console.warn(
      `\n---------------START--------------------\n\n${msg}\n\n----------------END---------------------`,
    );
  }
};
export const debugLog = (msg: string) => {
  if (visibilityLevel) {
    console.debug(
      `\n---------------START--------------------\n\n${msg}\n\n----------------END---------------------`,
    );
  }
};
export const infoLog = (msg: string, e: unknown) => {
  if (visibilityLevel) {
    console.info(
      `\n---------------START--------------------\n\n${msg}\n\n----------------END---------------------`,
    );
  }
};
