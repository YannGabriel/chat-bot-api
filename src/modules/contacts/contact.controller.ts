import { Body, Controller, Get, Post } from "@nestjs/common";
import { ContactService } from "./contact.service";
import { CreateContactDTO } from "./dto/create-contact.dto";


@Controller("contacts")
export class ContactsController{
    constructor(
        private readonly contactService: ContactService
    ){}

    @Get()
    async getContacts(){
        return await this.contactService.listContacts()
    }

    @Post()
    async createContact(@Body()contactData: CreateContactDTO){
        return await this.contactService.createContact(contactData)
    }
}