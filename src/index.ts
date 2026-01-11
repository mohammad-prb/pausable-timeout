import {handlerType} from "./interface";

export default class Timeout {
    private id: number;

    private startTime: number;

    private remaining: number;

    private handler: handlerType;

    constructor(handler: handlerType, timeout: number) {
        this.startTime = Date.now();
        this.remaining = timeout;
        this.handler = handler;

        this.id = setTimeout(this.handler, this.remaining);
    }

    public pause = (): void => {
        clearTimeout(this.id);

        this.remaining -= Date.now() - this.startTime;
    }

    public play = (): void => {
        this.startTime = Date.now();

        this.id = setTimeout(this.handler, this.remaining);
    }

    public execute = (): void => {
        clearTimeout(this.id);

        this.handler();
    }
}
