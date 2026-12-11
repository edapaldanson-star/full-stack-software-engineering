
import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import {
  Community,
  CommunityDocument,
} from './schemas/community.schema';

import {
  Membership,
  MembershipDocument,
} from './schemas/membership.schema';

import {
  User,
  UserDocument,
} from '../users/schemas/user.schema';

import { CreateCommunityDto } from './dto/create-community.dto';
import { AddMemberDto } from './dto/add-member.dto';

@Injectable()
export class CommunitiesService {
  constructor(
    @InjectModel(Community.name)
    private communityModel: Model<CommunityDocument>,

    @InjectModel(Membership.name)
    private membershipModel: Model<MembershipDocument>,

    @InjectModel(User.name)
    private userModel: Model<UserDocument>,
  ) {}

  private generateSlug(name: string): string {
    const slug = name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    if (!slug) {
      throw new BadRequestException(
        'Community name must contain letters or numbers',
      );
    }

    return slug;
  }

  private isDuplicateKeyError(error: unknown): boolean {
    return (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      error.code === 11000
    );
  }

  async findAll(search?: string) {
    const filter = search?.trim()
      ? { $text: { $search: search.trim() } }
      : {};

    return this.communityModel.find(filter).exec();
  }

  async findOne(id: string) {
    const community = await this.communityModel
      .findById(id)
      .exec();

    if (!community) {
      throw new NotFoundException('Community not found');
    }

    return community;
  }

  async create(data: CreateCommunityDto) {
    const user = await this.userModel
      .findById(data.userId)
      .exec();

    if (!user) {
      throw new NotFoundException('Creator user not found');
    }

    try {
      const community = new this.communityModel({
        name: data.name.trim(),
        description: data.description.trim(),
        type: data.type.trim(),
        slug: this.generateSlug(data.name),
      });

      await community.save();

      const membership = new this.membershipModel({
        userId: user._id,
        communityId: community._id,
        role: 'admin',
      });

      await membership.save();

      return community;
    } catch (error) {
      if (this.isDuplicateKeyError(error)) {
        throw new ConflictException(
          'A community with this slug already exists',
        );
      }

      throw error;
    }
  }

  async addMember(
    communityId: string,
    data: AddMemberDto,
  ) {
    const community = await this.communityModel
      .findById(communityId)
      .exec();

    if (!community) {
      throw new NotFoundException('Community not found');
    }

    const user = await this.userModel
      .findById(data.userId)
      .exec();

    if (!user) {
      throw new NotFoundException('User not found');
    }

    try {
      const membership = new this.membershipModel({
        userId: user._id,
        communityId: community._id,
        role: 'member',
      });

      return await membership.save();
    } catch (error) {
      if (this.isDuplicateKeyError(error)) {
        throw new ConflictException(
          'User is already a member of this community',
        );
      }

      throw error;
    }
  }
}
