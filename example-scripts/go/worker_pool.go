// worker_pool.go
// Demonstrates goroutines, channels and sync.WaitGroup with a small worker
// pool that "processes" jobs (simulated downloads) concurrently.
//
// Run:
//   go run worker_pool.go
//   go run worker_pool.go -workers 8 -jobs 20

package main

import (
	"flag"
	"fmt"
	"math/rand"
	"sync"
	"time"
)

type result struct {
	jobID  int
	worker int
	output string
}

func worker(id int, jobs <-chan int, results chan<- result, wg *sync.WaitGroup) {
	defer wg.Done()
	for job := range jobs {
		// Pretend we are doing slow work, e.g. downloading a file.
		delay := time.Duration(100+rand.Intn(400)) * time.Millisecond
		time.Sleep(delay)
		results <- result{
			jobID:  job,
			worker: id,
			output: fmt.Sprintf("job %2d finished on worker %d after %v", job, id, delay.Round(time.Millisecond)),
		}
	}
}

func main() {
	workers := flag.Int("workers", 4, "number of concurrent workers")
	jobCount := flag.Int("jobs", 12, "number of jobs to process")
	flag.Parse()

	jobs := make(chan int, *jobCount)
	results := make(chan result, *jobCount)

	var wg sync.WaitGroup
	for w := 1; w <= *workers; w++ {
		wg.Add(1)
		go worker(w, jobs, results, &wg)
	}

	start := time.Now()
	for j := 1; j <= *jobCount; j++ {
		jobs <- j
	}
	close(jobs)

	go func() {
		wg.Wait()
		close(results)
	}()

	for res := range results {
		fmt.Println(res.output)
	}
	fmt.Printf("\n%d jobs handled by %d workers in %v\n", *jobCount, *workers, time.Since(start).Round(time.Millisecond))
}
