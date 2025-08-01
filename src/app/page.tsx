'use client';
import 'bootstrap/dist/css/bootstrap.css';

export default function Home() {

  async function perimeter(e: any){
    e.preventDefault();

    const data = {
      Number: Number((e.target.number.value))
    }

    function fibonacciSeries(n: number) {
      let fib = [0, 1];

      for (let i = 2; i < n; i++) {
        fib[i] = fib[i - 1] + fib[i - 2];
      }
      return fib.slice(0, n);
    }

    const result = fibonacciSeries(data.Number + 2);
    const sum = result.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
    const finalResult = sum * 4

    alert(finalResult)
  }

  return(
      <form onSubmit={perimeter} className="container col-6 text-center mt-4 bg-light">
        <div>
            <div className="d-flex justify-content-center form-group">
                <div className="form-group col-5 px-md-4 mb-3">
                    <label>Enter The Perimeter Number</label>
                    <input type="number" className="form-control" id="number" required aria-describedby="emailHelp " />
                </div>
            </div>
            <button type="submit" className="btn btn-primary mt-3 mx-auto d-block">Send the sentence</button>
        </div>
    </form>
  );
}
