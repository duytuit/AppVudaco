import { Storage } from "@api/ApiType";
import { init } from "@api/init";
import eventEmitter from "@lib/EventEmitter";
import { useServer } from "@stores/server";

export const onChangeLocal = (item: Storage) => {
    useServer.getState().setStorage(item);
    eventEmitter.emit('chuyen_di/refresh')
    init()
  };