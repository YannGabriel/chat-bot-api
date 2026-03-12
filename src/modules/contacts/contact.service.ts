import { Injectable } from "@nestjs/common";
import { Repository } from "typeorm";
import { InjectRepository } from '@nestjs/typeorm';
import { ContactsEntity } from "./entitys/contact.entity";
import { CreateContactDTO } from "./dto/create-contact.dto";
import { ListContactDTO } from "./dto/list-contacts.dto";


@Injectable()
export class ContactService {
    constructor(
        @InjectRepository(ContactsEntity)
        private readonly contactRepository: Repository<ContactsEntity>
    ){}

    async createContact (contactData: CreateContactDTO){
        const contact = {
            name: contactData.name,
            telephone: contactData.telephone
        }

        const createContact = await this.contactRepository.create(contact)
        const saveContact = await this.contactRepository.save(createContact)
        return `Salvei o Contato com o telefone ${contactData.telephone}`
    }

    async listContacts (){
        const contacts: ListContactDTO[] = await this.contactRepository.find()
        return contacts
    }
}