import {handlerType} from "./interface";

export default class Timeout {
    /**
     * The ID of the timeout.
     */
    private id: ReturnType<typeof setTimeout>;  // For work in both Node.js and browser environments

    /**
     * The start time of the timeout.
     */
    private startTime: number;

    /**
     * The remaining time for the timeout.
     */
    private remaining: number;

    /**
     * The timeout handler function.
     */
    private handler: handlerType;

    /**
     * Creates a new Timeout instance.
     *
     * @param handler The function to be executed after the timeout.
     * @param timeout The duration of the timeout in milliseconds.
     */
    constructor(handler: handlerType, timeout: number) {
        this.startTime = Date.now();
        this.remaining = timeout;
        this.handler = handler;

        this.id = setTimeout(this.handler, this.remaining);
    }

    /**
     * Pauses the timeout.
     */
    public pause = (): void => {
        clearTimeout(this.id);

        this.remaining -= Date.now() - this.startTime;
    }

    /**
     * Resumes the timeout.
     */
    public play = (): void => {
        this.startTime = Date.now();

        this.id = setTimeout(this.handler, this.remaining);
    }

    /**
     * Executes the timeout handler immediately.
     */
    public execute = (): void => {
        clearTimeout(this.id);

        this.handler();
    }
}
