import axios, {
  AxiosError,
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
} from 'axios';
import { encodeFormData, extraParams } from './formdata';
import DeviceInfo from 'react-native-device-info';
import MMKVStorage from '@lib/MMKVStorage';
import { Notify } from '@components';
import { handleLogout, init } from './init';

class Client {
  client: AxiosInstance;
  token?: string;
  authenticated = true;
  expired = false;
  headers = { abc: '123' } as any;
  get current() {
    return this.client
  }
  setToken(token: string) {
    this.token = token;
  }
  setHeaders(headers: any) {
    this.headers = headers;
  }
  setExpired(expired: boolean) {
    this.expired = expired;
  }
  constructor(url: string, { authenticated = true, headers = {}, version = true }: ConfigBase) {
    this.authenticated = authenticated;
    this.client = axios.create({
      baseURL: url,
      timeout: 30000,
    });
    this.headers = headers;
    this.client.interceptors.request.use(
      async config => {
        if (this.expired && this.authenticated) {
          throw new axios.Cancel('Token expired [this.expired true]');
        }
        // const { isConnected } = await NetInfo.fetch()
        // if (!isConnected) throw new Error('no_network')
        config.headers = { ...config.headers, ...this.headers };
        if (this.authenticated) {
          const DEVICE_ID = MMKVStorage.getKey('@DEVICE_ID');
          const token = MMKVStorage.getKey('@ACCESS_TOKEN');
          if (token) config.headers['Authorization'] = `Bearer ${token}`;
          // if (DEVICE_ID) config.headers['device'] = DEVICE_ID;
        }
        config.headers['x-app-version'] = DeviceInfo.getVersion();
        // config.headers['x-device-type'] = Platform.OS.toUpperCase();
        return config;
      },
      error => {
        return Promise.reject(error);
      },
    );
    this.client.interceptors.response.use(
      function (response: AxiosResponse) {
        return { ...response, error: false, errorText: 'Thành công' };
      },
      async e => {
        let error = e
        console.info('error', error)
        error.error = true;
        error.errorText = error.message || '';
        if (error.message === 'Network Error') {
          error.errorText = `Kết nối mạng không ổn định!`;
        }
        if (error.response) {
          if (error?.message.startsWith('timeout of'))
            error.errorText = `[server timeout]`;

          if (error.response.status === 401) {
            Notify.error('Phiên đăng nhập đã hết hiệu lực, vui lòng đăng nhập lai');
            handleLogout()
            if (this.expired) return;
            this.expired = true;
            error.errorText = 'Phiên đăng nhập đã hết hạn';
            return Promise.reject(error);
          }
        }
        return Promise.resolve(error);
      },
    );
  }
}

export class HttpClient<T> {
  message: string;
  res: AxiosHandlerV2<T>;
  data: T | null;

  constructor(res: AxiosHandlerV2<T>) {
    this.res = res;
    this.data = res.data?.data ?? null
    this.message = this.getMessage();
  }
  getMessage() {
    if (this.res.error) {
      return this.res.errorText || this.res.data?.message || '';
    } else {
      return this.res.data?.message || '';
    }
  }
  get isSuccess() {
    if (!this.success) {
      Notify.error(this.message);
    }
    return this.success;
  }
  get success() {
    if (this.res.error) {
      return false;
    } else if (!this.res.data) {
      return false;
    } else {
      if (this.res.status !== 200) return false;
      if (this.res.data?.status === false) return false;
      if (this.res.data?.status === 'OK') return true;
      if (this.res.data?.status === true) return true;
      return true;
    }
  }

  mapper<U>(handler: (e: T) => U): HttpClient<U> {
    const newData = handler(this.res.data);

    // tạo HttpClient mới với type mới
    const newRes = {
      ...this.res,
      data: newData,
    } as AxiosResponseV2<U>;

    return new HttpClient<U>(newRes);
  }
}
type IRDefault<T> = {
  error: boolean;
  errorText: string;
  data: T & {
    message?: string;
    status?: string | boolean | number;
    data?: any
  };
};
type AxiosResponseV2<T> = AxiosResponse<T> & IRDefault<T>;
type AxiosErrorV2<T> = AxiosError<T> & IRDefault<T>;
type AxiosHandlerV2<T> = AxiosResponseV2<T> | AxiosErrorV2<T>;
type ConfigBase = {
  authenticated?: boolean;
  version?: boolean;
  headers?: any;
};
type RequestOptions = AxiosRequestConfig & {
  retry?: number; // số lần retry
  retryDelay?: number; // delay giữa các lần retry
  lockKey?: string; // chặn gọi nhanh
};

export class Services {
  private client: Client;
  private params: Record<string, any> = {
    StorageId: MMKVStorage.getKey('@STORAGE_ID'),
    UserId: MMKVStorage.getKey('@USER_ID'),
  };

  constructor(baseUrl: string, config: any = {}) {
    this.client = new Client(baseUrl, config)
  }

  setParams(values: Record<string, any>) {
    this.params = { ...this.params, ...values };
  }
  get current() {
    return this.client
  }

  async request<T = any>(options: RequestOptions): Promise<HttpClient<T>> {
    const { retry = 0, retryDelay = 1000, ...config } = options;
    const result = await new Promise<AxiosHandlerV2<T>>(async (resolve, reject) => {
      try {
        let attempt = 0;
        let success = false
        while (attempt <= retry && !success) {
          attempt++;
          try {
            const res = await this.client.current.request<T>(config) as AxiosHandlerV2<T>;
            if (res.error) throw res;
            success = true;
            resolve(res);
          } catch (e) {
            if (attempt > retry) throw e;
            await new Promise<void>(resolve => setTimeout(resolve, retryDelay));
          }
        }
      } catch (error) {
        const e = error as AxiosHandlerV2<T>;
        resolve(e);
      }
    });
    return new HttpClient<T>(result);
  }

  // ========= Helpers =========
  get<T>(url: string, config?: RequestOptions) {
    const params = {
      ...this.params,
      ...(config?.params || {}),
    };
    return this.request<T>({
      method: 'GET',
      url,
      ...config,
      params,
    });
  }

  post<T>(url: string, data?: any, config?: RequestOptions) {
    return this.request<T>({ method: 'POST', url, data, ...config });
  }
  postLoginTest<T>(url: string, data?: any, config?: RequestOptions) {
    return this.post<T>(url, JSON.stringify(data), { headers: { "Content-Type": "application/json" } });
  }
  patch<T>(url: string, data?: any, config?: RequestOptions) {
    return this.request<T>({ method: 'PATCH', url, data, ...config });
  }
  postFile1<T>(url: string, data?: any, config?: RequestOptions) {
    return this.request<T>({ method: 'POST', url, data, ...config });
  }
  postFile<T>(url: string, bodyMulti: any, filesObject: any, alt = 'file') {
    const formData = encodeFormData(bodyMulti, filesObject, alt);
    return this.request<T>({
      method: 'POST',
      url,
      data: formData,
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  }
  put<T>(url: string, data?: any, config?: RequestOptions) {
    return this.request<T>({ method: 'PUT', url, data, ...config });
  }
  delete<T>(url: string, config?: RequestOptions) {
    return this.request<T>({ method: 'DELETE', url, ...config });
  }
}
