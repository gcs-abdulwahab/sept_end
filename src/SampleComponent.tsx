interface SampleComponentProps {
	x1: number;
	x2: number;
}

const SampleComponent = ({ x1, x2 }: SampleComponentProps) => {
	function add(a: number, b: number): number {
		return a + b;
	}

	function average(a: number, b: number): number {
		return (a + b) / 2;
	}

	function isEven(n: number): boolean {
		return n % 2 === 0;
	}

	function printNumbers(n: number): void {
		{
			let i = 0;
			for (i = 0; i < n; i++) {
                console.log(n-i);
            }
		}
	}

    printNumbers(5);
    console.log('-------------------------')

	return <></>;
};

export default SampleComponent;
