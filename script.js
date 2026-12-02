//your JS code here. If required.
let promise1 = new Promise((resolve, reject) => {
	setTimeout(() => {
		let arr = [1,2,3,4];
		resolve(arr);
	}, 3000);
});

promise1.then((arr) => {
	//filtering odd one -keep only even
	let arrEve = arr.filter((num) => {
		if(num%2 == 0){
			return true;
		}
	});

	let result = document.getElementById("output");
	
	setTimeout(() => {
		result.innerHTML = `[${arrEve.join(," ")}]`;
	}, 1000);

	//doubling arr values
	let arrMul = arrEve.map((element, i) => {
		arrEve[i] = element*2;
	});

	setTimeout(() => {
		result.innerHTML = `[${arrMul.join(", ")}]`;
	}, 2000);
	
});

