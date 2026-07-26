const user = {

    name: "Sain",

    regularGreet: function () {
        console.log("Regular:", this.name);
    },

    arrowGreet: () => {
        console.log("Arrow:", this.name);
    }

};

user.regularGreet();
user.arrowGreet();