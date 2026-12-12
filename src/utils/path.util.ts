const getApiURL = (isWebsocket?: boolean) => {
  return `${ isWebsocket ? process.env.API_WEBSOCKET_PROTOCOL : process.env.API_PROTOCOL}://${process.env.API_HOST}${process.env.API_PORT ? `:${process.env.API_PORT}` : ''}`;
};

const getPanelURL = () => {
  return `${process.env.PANEL_PROTOCOL}://${process.env.PANEL_HOST}${process.env.PANEL_PORT ? `:${process.env.PANEL_PORT}` : ''}`;
};

const getImageURL = () => {
  return `${getApiURL()}/uploads/images/`;
};

const getStaticURL = () => {
  return `${getApiURL()}/uploads/static/`;
};

const getFlagURL = () => {
  return `${getApiURL()}/uploads/flags/`;
};

const createPath = (...paths: (number | string | undefined)[]) => {
  let returnPath = '';
  for (let path of paths) {
    if (path) {
      if (typeof path === 'string' && path.length > 0 && path.startsWith('/')) {
        path = path.slice(1);
      }

      returnPath += `/${path.toString()}`;
    }
  }
  return returnPath;
};

export const PathUtil = {
  getApiURL,
  getImageURL,
  getFlagURL,
  createPath,
  getStaticURL,
  getPanelURL
};
