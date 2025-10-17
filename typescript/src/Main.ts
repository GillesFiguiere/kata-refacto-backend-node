import {Application} from "./Application";
import {Frankfurter} from "./Frankfurter";

const application = new Application(new Frankfurter());
application.start(3000);
