/**
 * A base, abstract cass that only allows one instance of its subclass
 */
export class Singleton{
    /**
     * @type {WeakMap<Function, Singleton>} A map of each active singleton
     */
    static #instances = new WeakMap();

    /**
     * Creates and returns a singleton
     */
    constructor(){
        // First, reference the class itself so get set
        let currentClass = this.constructor;

        // The nature for this cass is to be abstract. While
        if (new.target === Singleton){
            throw new Error("Singleton class is abstract. Please use a subclass.");
        }

        // Next, prevent direct instantiation if an instance already exists
        if (Singleton.#instances.has(currentClass)){
            throw new Error(`${currentClass.name} already exists. Please use ${currentClass.name}.instance.`)
        }

    // Finally, store the newly created subclass instance
    Singleton.#instances.set(currentClass, this);
  }

  /**
   * Returns the reference of the singleton
   */
  static get instance() {
    if (!Singleton.#instances.has(this)){
      // This'd end up calling the constructor at the end of the day
      new this();
    }

    return /** @type {Singleton} */ Singleton.#instances.get(this); // NOTE: The type casting is being done so that CheckJS doesn't get angy.
  }
}