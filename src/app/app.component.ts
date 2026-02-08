import * as XLSX from 'xlsx';
import { Component,OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit{

  name: string = '';
  loanAmount: number | null = null;
  loanType: string = '';
  interestRate: number | null = null;
  tenure: number | null = null;
  editIndex:number|null=null;
  date:string='';
  isEditMode:boolean=false;

  customers: any[] = [];

  addCustomer() {
	
	const fordate=new Date(this.date).toLocaleDateString(
	'en-GB',
	{day:'numeric',month:'long',year:'numeric'}  );

    this.customers.push({
      name: this.name,
      loanAmount: this.loanAmount,
      loanType: this.loanType,
      interestRate: this.interestRate,
      tenure: this.tenure,
      date:fordate,
      isEditing:false

    });

	this.saveToLocalStorage();

    // clear form after adding
    this.name = '';
    this.loanAmount = null;
    this.loanType = '';
    this.interestRate = null;
    this.tenure = null;
    this.date='';
    
  }
  
  editCustomer(i:number){
	this.customers[i].isEditing=true;
}

  saveCustomer(i:number){
	this.customers[i].isEditing=false;
	this.saveToLocalStorage();
}
 
  cancelEdit(i: number) {
    this.customers[i].isEditing = false;
}

  deleteCustomer(index: number) {
    this.customers.splice(index, 1);
    this.saveToLocalStorage();
  }

ngOnInit(){
	const savedCustomers=localStorage.getItem('customers');
	if (savedCustomers){
	this.customers=JSON.parse(savedCustomers);
	}
}

saveToLocalStorage(){
	localStorage.setItem('customers',JSON.stringify(this.customers));
}



exportToExcel(){
	const worksheet=XLSX.utils.json_to_sheet(this.customers);
	const workbook=XLSX.utils.book_new();
	
	
	XLSX.utils.book_append_sheet(workbook,worksheet,'Customers');
	XLSX.writeFile(workbook,'customers.xlsx');
}



}
