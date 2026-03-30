export abstract class ServiceBase {
  static API_URL = 'https://fakestoreapi.com';

  static getapiUrl = (path: string) => {
    return `${this.API_URL}/${path}`;
  }
}