import { ApiEndPoints } from '@constants/apiEndPoints';
import { PathUtil } from '@utils/path.util';

const webSocketVisitorCount = () =>  {
  const ws = new WebSocket(PathUtil.getApiURL(true) + ApiEndPoints.VIEW_WITH.WEBSOCKET_VISITOR_COUNT);
  console.log(PathUtil.getApiURL() + ApiEndPoints.VIEW_WITH.WEBSOCKET_VISITOR_COUNT, ws);
  return ws;
}

export const ViewService = {
  webSocketVisitorCount
};
