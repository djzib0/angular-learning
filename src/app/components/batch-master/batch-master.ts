import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-batch-master',
  imports: [FormsModule, ],
  templateUrl: './batch-master.html',
  styleUrl: './batch-master.css',
})
export class BatchMaster {

  ngOnInit(): void {
    this.getAllBatches();
  }
  
  newBatchObj: Batch = new Batch();
  allBatches = signal<Batch[]>([]);
  internalAllBatches = signal<Batch[]>([])
  
  http = inject(HttpClient)
  
  getAllBatches() {
    this.http.get("https://api.freeprojectapi.com/api/FeesTracking/batches").subscribe({
      next: (res: any) => {
        this.allBatches.set(res);
        console.log(this.allBatches)
      },
      error: (error: any) => {
        console.log("something went wrong", error.error.message)
      }
    })
  }

  onSaveBatch() {
    this.http.post("https://api.freeprojectapi.com/api/FeesTracking/batches", this.newBatchObj).subscribe({
      next: (result:any) => {
        this.getAllBatches(); // refresh page
      },
      error: (error: any) => {
        console.log(error, "error here")
      }
    })
  }

  onEditBatch (data: Batch) {
    const stringData = JSON.stringify(data);
    const strObj = JSON.parse(stringData);
    this.newBatchObj = strObj;
  }

  onUpdateBatch() {
    console.log(this.newBatchObj.batchId, " id")
    this.http.put(`https://api.freeprojectapi.com/api/FeesTracking/batches/${this.newBatchObj.batchId}`, this.newBatchObj).subscribe({
      next: (res: any) => {
        console.log("succesfully updated")
        this.getAllBatches(); // refresh page
        this.newBatchObj = new Batch();
      }
    })
  }

  onDeleteBatch(id: number) {
    const isConfirmed = confirm("Are you sure want to Delete?");
    if (isConfirmed === true) {
      this.http.delete(`https://api.freeprojectapi.com/api/FeesTracking/batches/${id}`).subscribe({
        next: (res: any) => {
          alert("Item deleted succesfully!")
          this.getAllBatches();
          this.newBatchObj = new Batch();
        },
        error: (error: any) => {
          console.log("Couldn't delete item, something went wrong")
        }
      })
    }
  }

}

class Batch {
  batchId: number;
  batchName: string;
  createdDate: Date;

  constructor() {
    this.batchId = 0;
    this.batchName = "",
    this.createdDate = new Date();
  }
}
