class A {
  private z = 10;
 
  public sameAs(other: A) {
    // No error
    return other.z === this.z;
  }
}

//Different OOP languages disagree about whether different instances of the same class may access each others’ private members
// . While languages like Java, C#, C++, Swift, and PHP allow this, Ruby does not.