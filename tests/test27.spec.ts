class A {
    test1(){
        console.log("I am in test1 method!");
    }

    test2(){
        console.log("I am in test2 method!");
    }
}

class B extends A{
    test3(){
        console.log("I am in test3 method!");
    }

    test4(){
        console.log("I am in test4 method!");
    }
}

let b = new B();
b.test1();
b.test2();
b.test3();
b.test4();